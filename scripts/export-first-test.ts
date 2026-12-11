import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { strFromU8, strToU8, unzipSync, zipSync } from "fflate";
import { parseAdaptiveProject } from "../packages/compiler/v2";

// A fixed first-test release: names distinguish these files from existing AIs.
const revision = "2026-10-30";
const compilerSource = "8caa310d5cb33115828e520f863f0f696dc65995";
const nativeHashes = {
  britons: "612101402a986b12fdcfba8919cca31b4c8e13985afe7131fa8114ce2809dc64",
  portuguese: "b9f196fdae1e419a803cf18dadf12f748116c1f7bcd2d773180fe30228779a2d",
};
const root = "AI-Workshop-First-Test";
const folder = path.resolve(process.argv[2] ?? "examples/first-test");
const files: Record<string, string> = {};
const sha256 = (value: string | Uint8Array) => createHash("sha256").update(value).digest("hex");

// Rebuild the dated packet from its immutable, hash-checked source archives.
// New editor releases write their samples elsewhere, keeping old evidence reproducible.
const sources = [
  ["britons", "Britons", "Greenwood Adaptive Archers", "3a28c0773c1d919fa6399576959d57d4f6cfc74c77d836d1119fafc9c8b0fa37"],
  ["portuguese", "Portuguese", "Portuguese Castle Guns", "95e53a6c9f69e386085962a5822d5fa65de1896aa09b4359c386902b46ef3704"],
] as const;
for (const [civ, label, name, archiveHash] of sources) {
  const bytes = await fs.readFile(`examples/adaptive/${name}.zip`);
  assert.equal(sha256(bytes), archiveHash);
  const existing = unzipSync(bytes);
  const project = parseAdaptiveProject(strFromU8(existing[`${name}.workshop.json`]));
  const script = strFromU8(existing[`${name}.per`]);
  assert.equal(sha256(script), nativeHashes[civ]);
  assert.equal(project.civilization, civ);
  assert.equal(project.name, name);
  assert.ok(script.startsWith(`; ${name} | AI Workshop adaptive compiler\r\n`));
  project.name = `Workshop Test ${label} ${revision}`;
  files[`AI/${project.name}.ai`] = strFromU8(existing[`${name}.ai`]);
  files[`AI/${project.name}.per`] = script.replace(`; ${name} |`, `; ${project.name} |`);
  files[`Projects/${project.name}.workshop.json`] = JSON.stringify(project,null,2);
  files[`Diagnostics/${civ}-source-map.json`] = strFromU8(existing["source-map.json"]);
}

const kitBytes = await fs.readFile("examples/adaptive/Workshop-Windows-Test-Kit.zip");
assert.equal(sha256(kitBytes), "09cf136b89309a3033ea77c555376cbe57b58f8b1b128a3034b3b386fddb76d7");
const kit = Object.fromEntries(Object.entries(unzipSync(kitBytes)).map(([key,value]) => [key, strFromU8(value)]));
files[`AI/Workshop Test Load ${revision}.ai`] = kit["probes/Workshop Load Probe.ai"];
files[`AI/Workshop Test Load ${revision}.per`] = kit["probes/Workshop Load Probe.per"];
files["README.md"] = await fs.readFile("docs/FIRST_GAME_TEST.md", "utf8");
files["RESULTS.txt"] = `AI WORKSHOP FIRST GAME TEST — ${revision}
Native result: NOT RUN — fill after playing.

Date:
macOS version:
In-game AoE II version (screenshot is fine):
Did an ordinary built-in AI match run/save/reload?:
AI folder used:
Any changed settings or active gameplay mods:

BRITONS — NOT RUN
Exact AI selected: Workshop Test Britons ${revision}
Bot civilization set to Britons?:
Name appeared in opponent selector?:
Match started without script errors?:
At 10 game minutes (what you could see, or unknown):
At 20 game minutes:
Later ages/army, if continued:
Exact error / stuck behavior and game time:
Match setup screenshot:
Save / recorded game filenames:
Map seed if available:

PORTUGUESE — NOT RUN
Exact AI selected: Workshop Test Portuguese ${revision}
Bot civilization set to Portuguese?:
Name appeared in opponent selector?:
Match started without script errors?:
At 10 game minutes:
At 20 game minutes:
Castle / Organ Guns / later ages, if observed:
Exact error / stuck behavior and game time:
Match setup screenshot:
Save / recorded game filenames:
Map seed if available:

OPTIONAL LOAD PROBE — NOT RUN
Only needed if diagnosing a load problem.
Name appeared?:
Match started?:
Errors?:
Local message visible, not visible, or not checked?:

Use PASS only for an observed check; FAIL for an observed problem;
BLOCKED if the setup prevented testing; NOT RUN for anything not tried.
Unknown because of fog is a valid answer. Keep earlier results when repeating.
`;
files["MANIFEST.json"] = JSON.stringify({
  package: root,
  revision,
  compilerSourceCommit: compilerSource,
  projectVersion: 2,
  nativeResult: "NOT RUN",
  platformForFirstTest: "macOS Steam",
  presetChanges: "Names only; native rule bodies and preset settings preserved",
  files: Object.fromEntries(Object.entries(files).map(([name, text]) => [name, { bytes: strToU8(text).length, sha256: sha256(text) }])),
}, null, 2) + "\n";

const bytes = zipSync(Object.fromEntries(Object.entries(files).map(([name, text]) => [
  `${root}/${name}`, [strToU8(text), { mtime: new Date(`${revision}T12:00:00Z`) }],
])), { level: 9 });
const unpacked = unzipSync(bytes);
assert.deepEqual(Object.keys(unpacked).sort(), Object.keys(files).map((name) => `${root}/${name}`).sort());
for (const [name, text] of Object.entries(files)) assert.equal(strFromU8(unpacked[`${root}/${name}`]), text);
const nativePaths = Object.keys(unpacked).filter((name) => name.startsWith(`${root}/AI/`));
assert.equal(nativePaths.length, 6);
for (const name of nativePaths.filter((name) => name.endsWith(".per"))) {
  assert.equal(unpacked[name.replace(/\.per$/, ".ai")].length, 0);
  assert.match(strFromU8(unpacked[name]), /UNVERIFIED/);
}

await fs.mkdir(path.join(folder, "Working"), { recursive: true });
const candidate = path.join(folder, "Working", `${root}.zip`);
await fs.writeFile(candidate, bytes);
assert.equal(sha256(await fs.readFile(candidate)), sha256(bytes));
const destination = path.join(folder, `${root}.zip`);
try {
  const previous = await fs.readFile(destination);
  if (sha256(previous) !== sha256(bytes)) {
    const archive = path.join(folder, "Archive");
    await fs.mkdir(archive, { recursive: true });
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    await fs.writeFile(path.join(archive, `${root}-${timestamp}-r1-${sha256(previous).slice(0, 12)}.zip`), previous, { flag: "wx" });
  }
} catch (error) {
  if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
}
await fs.rename(candidate, destination);
await fs.rmdir(path.join(folder, "Working"));
console.log(JSON.stringify({ file: destination, bytes: bytes.length, sha256: sha256(bytes), entries: Object.keys(unpacked).length, aiPairs: 3, nativeResult: "NOT RUN" }, null, 2));
