import { test } from "node:test";
import assert from "node:assert/strict";
import {
  nativeKitFiles,
  scenariosFor,
  nativeProbeChecks,
} from "../src/adaptive/nativeKit";
import { CIVILIZATIONS, MAP_STYLES } from "../packages/compiler/v2/model";
import {
  ARABIA_SEEDS,
  REQUIRED_CHECKS,
  PLATFORMS,
  nativeResult,
  type MatchEvidence,
} from "../src/adaptive/acceptance";
test("native kit allocates every civilization, platform and map and pairs independent probes", () => {
  const files = nativeKitFiles();
  assert.equal(
    files["MATCHES.csv"].split("\n").length,
    1 +
      CIVILIZATIONS.length *
        PLATFORMS.length *
        (ARABIA_SEEDS.length + MAP_STYLES.length - 1),
  );
  assert.equal(Object.keys(files).filter((x) => x.endsWith(".per")).length, 5);
  for (const name of Object.keys(files).filter((x) => x.endsWith(".per"))) {
    assert.equal(files[name.replace(/\.per$/, ".ai")], "");
    assert.match(files[name], /UNVERIFIED/);
    assert.doesNotMatch(files[name], /\(cc-|\(up-cc-|\(load /);
  }
  const record = JSON.parse(files["run-record.json"]);
  assert.equal(record.status, "NOT RUN");
  for (const field of [
    "runId",
    "platform",
    "osVersion",
    "gameBuild",
    "projectVersion",
    "projectFile",
    "scriptFile",
    "replay",
    "save",
    "errorLog",
    "actual",
  ]) {
    assert.equal(
      record[field],
      "",
      `${field} must not claim unobserved evidence`,
    );
  }
});

test("native kit gives each capability and applicable preset scenario its own unrun record", () => {
  const files = nativeKitFiles();
  for (const [id, name] of nativeProbeChecks) {
    assert.ok(files[`probes/${name}.per`]);
    assert.ok(
      files["PROBES.csv"]
        .split("\n")
        .some((line) => line.startsWith(`probe-${id},`)),
    );
  }
  assert.equal(
    files["PROBES.csv"].split("\n").length,
    nativeProbeChecks.length + 1,
  );
  const scenarios = files["SCENARIOS.csv"].split("\n").slice(1);
  assert.equal(
    scenarios.length,
    CIVILIZATIONS.reduce((count, civ) => count + scenariosFor(civ).length, 0),
  );
  assert.equal(
    new Set(scenarios.map((line) => line.split(",")[0])).size,
    scenarios.length,
  );
  assert.ok(scenarios.every((line) => line.endsWith(",NOT RUN,,")));
  assert.ok(
    scenarios.some((line) => line.startsWith("portuguese-castle-loss,")),
  );
  assert.ok(!scenarios.some((line) => line.startsWith("britons-castle-loss,")));
  assert.ok(!scenarios.some((line) => line.startsWith("huns-housing,")));
  for (const civ of CIVILIZATIONS) {
    for (const platform of PLATFORMS) {
      const prefix = `${civ}-arabia-1v1-${platform}-`;
      const matches = files["MATCHES.csv"]
        .split("\n")
        .filter((line) => line.startsWith(prefix));
      assert.equal(matches.length, 5);
      assert.ok(matches.every((line) => line.endsWith(",,NOT RUN,,,")));
    }
  }
  const arena = nativeKitFiles("franks", "arena-1v1");
  assert.equal(arena["MATCHES.csv"].split("\n").length, 3);
  assert.match(
    arena["MATCHES.csv"],
    /franks-arena-1v1-Mac-1001,Franks,Arena,Mac/,
  );
  assert.equal(JSON.parse(arena["run-record.json"]).map, "Arena");
  assert.match(files["BASELINE.csv"], /15 minutes/);
  assert.match(files["START-HERE.txt"], /Mac success does not verify Windows/);
  assert.match(files["START-HERE.txt"], /BLOCKED/);
});

test("match evidence stays specific to build, map, platform, distinct seed and script", () => {
  const match: MatchEvidence = {
    civilization: "britons",
    map: "arabia-1v1",
    platform: "Mac",
    gameBuild: "A",
    scriptSha256: "example",
    actualSeed: 1001,
    record: "case.json",
    checks: REQUIRED_CHECKS,
    result: "passed",
  };
  const result = (matches: MatchEvidence[]) =>
    nativeResult("britons", "arabia-1v1", "Mac", "example", matches);
  assert.equal(
    result([
      { ...match, platform: "Windows" },
      { ...match, scriptSha256: "edited" },
      { ...match, map: "nomad-1v1" },
    ]),
    "Untested",
  );
  assert.equal(result([match, match]), "1/5 seeds · A");
  const suite = ARABIA_SEEDS.map((actualSeed) => ({ ...match, actualSeed }));
  assert.equal(result(suite), "Passed · A");
  assert.equal(result(suite.map(row => ({...row, checks:["load"]}))), "Checks pending · A");
  assert.equal(
    result([...suite, { ...match, gameBuild: "B" }]),
    "1/5 seeds · B",
  );
  assert.equal(
    result([...suite, { ...match, result: "failed" }]),
    "Failed · A",
  );
});
