import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { strToU8, strFromU8, unzipSync, zipSync } from "fflate";
import {
  CIVILIZATIONS,
  CATALOG_VERSION,
  MAP_STYLES,
  compileAdaptive,
  createPreset,
  parseAdaptiveProject,
} from "../packages/compiler/v2";
import { MAP_PROFILES } from "../packages/compiler/v2/mapProfiles";
import { nativeKitFiles } from "../src/adaptive/nativeKit";

// ZIPs are grouped by map. The game gets only the .ai and .per pairs.
const destination = path.resolve(process.argv[2] ?? "dist/roster");
const packageMetadata = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
await mkdir(destination, { recursive: true });
const license = await readFile(new URL("../public/aoe2techtree-LICENSE.txt", import.meta.url));
for (const map of MAP_STYLES) {
  const label = MAP_PROFILES[map].label;
  const files: Record<string, Uint8Array> = {};
  const bots = [];
  for (const civilization of CIVILIZATIONS) {
    const project = createPreset(civilization, map);
    const compiled = compileAdaptive(project);
    assert.ok(
      compiled.script,
      JSON.stringify({ civilization, map, diagnostics: compiled.diagnostics }),
    );
    const { name } = project;
    assert.ok(
      !Object.hasOwn(files, `AI/${name}.ai`),
      `Duplicate AI name: ${name}`,
    );
    const json = compiled.files[`${name}.workshop.json`];
    assert.deepEqual(parseAdaptiveProject(json), project);
    files[`AI/${name}.ai`] = strToU8(compiled.files[`${name}.ai`]);
    files[`AI/${name}.per`] = strToU8(compiled.script);
    files[`Projects/${name}.workshop.json`] = strToU8(json);
    files[`Diagnostics/${name}.json`] = strToU8(
      compiled.files["source-map.json"],
    );
    bots.push({
      civilization,
      name,
      projectSha256: createHash("sha256").update(json).digest("hex"),
      sha256: createHash("sha256").update(compiled.script).digest("hex"),
    });
  }
  for (const [file, contents] of Object.entries(nativeKitFiles(undefined, map)))
    files[`Test kit/${file}`] = strToU8(contents);
  files["Licenses/aoe2techtree.txt"] = license;
  files["README.txt"] = strToU8(
    `Workshop named opponents for ${label}\n\nChoose a civilization in roster.json. Copy its matching .ai and .per from AI into your player profile's AI folder. Choose that opponent, civilization and ${label} in a single-player skirmish. Use Dark Age, standard resources, 200 population and normal visibility. Open Projects in the editor to change a plan. The test kit records Mac and Windows separately. Native behaviour is unverified.\n\n${MAP_PROFILES[map].coverageNote} ${MAP_PROFILES[map].uncertainty}\n`,
  );
  files["roster.json"] = strToU8(
    JSON.stringify(
      { workshopVersion: packageMetadata.version, projectVersion: 2, catalog: CATALOG_VERSION, map: label, status: "Native DE unverified", bots },
      null,
      2,
    ),
  );
  const filename = path.join(
    destination,
    `Workshop-${label.replaceAll(" ", "-")}.zip`,
  );
  const candidate = `${filename}.${process.pid}.tmp`;
  await writeFile(candidate, zipSync(files, { level: 6 }));
  const archive = unzipSync(await readFile(candidate));
  assert.deepEqual(Object.keys(archive).sort(), Object.keys(files).sort());
  for (const [entry, bytes] of Object.entries(files))
    assert.ok(
      Buffer.from(archive[entry]).equals(bytes),
      `Changed ZIP entry: ${entry}`,
    );
  assert.equal(
    JSON.parse(strFromU8(archive["roster.json"])).bots.length,
    CIVILIZATIONS.length,
  );
  await rename(candidate, filename);
  console.log(`${filename}: verified ${bots.length} named opponents`);
}
