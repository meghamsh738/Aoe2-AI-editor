import assert from "node:assert/strict";
import { test } from "node:test";
import {
  loadLocalNativeEvidence,
  localNativeResult,
  mergeLocalNativeEvidence,
  NATIVE_RUN_RECORD_STORAGE_KEY,
  parseLocalNativeRunRecord,
  parseLocalNativeRunRecordFiles,
  REQUIRED_CHECKS,
  saveLocalNativeEvidence,
  type NativeRecordImportContext,
} from "../src/adaptive/acceptance";

const scriptSha256 = "a".repeat(64);
const context: NativeRecordImportContext = {
  civilization: "britons",
  map: "arabia-1v1",
  platform: "Mac",
  gameBuild: "Update 188329",
  scriptSha256,
};

function blankRunRecord(): string {
  return JSON.stringify({
    status: "NOT RUN",
    runId: "",
    testType: "",
    platform: "",
    gameBuild: "",
    scriptSha256: "",
    actualSeed: "",
    civilization: "",
    map: "",
    checks: Object.fromEntries(REQUIRED_CHECKS.map((check) => [check, "NOT RUN"])),
    replay: "",
    save: "",
    errorLog: "",
    expected: "",
    actual: "",
    errors: [],
    observations: [],
  });
}

function record(overrides: Record<string, unknown> = {}): string {
  const template = JSON.parse(blankRunRecord());
  return JSON.stringify({
    ...template,
    status: "PASS",
    runId: "britons-match-1001",
    testType: "match",
    gameBuild: context.gameBuild,
    scriptSha256,
    actualSeed: 1001,
    civilization: "Britons",
    map: "Arabia",
    platform: "Mac",
    expected: "The selected AI loads without parser errors.",
    actual: "The game loaded the AI and reported its startup message.",
    replay: "records/britons-match-1001.aoe2record",
    checks: Object.fromEntries(
      REQUIRED_CHECKS.map((check) => [check, check === "load" ? "PASS" : "NOT RUN"]),
    ),
    ...overrides,
  });
}

test("blank native kit templates cannot become passing local evidence", () => {
  const batch = parseLocalNativeRunRecordFiles(
    [{ name: "run-record.json", text: blankRunRecord() }],
    context,
  );
  assert.equal(batch.records.length, 0);
  assert.match(batch.errors[0], /NOT RUN or blank/);

  const invalidRecords: Array<[Record<string, unknown>, RegExp]> = [
    [{ runId: "" }, /runId/],
    [{ actualSeed: "1001" }, /actualSeed/],
    [{ replay: "" }, /replay/],
    [{ checks: {} }, /checks\./],
    [{ checks: Object.fromEntries(REQUIRED_CHECKS.map((check) => [check, "NOT RUN"])) }, /at least one required check/],
    [{ runId: "synthetic-fixture" }, /runId/],
    [{ actual: "" }, /expected and observed behavior/],
  ];
  for (const [overrides, message] of invalidRecords) {
    assert.throws(
      () => parseLocalNativeRunRecord(record(overrides), "synthetic.json", context),
      message,
    );
  }
});

test("each imported file is checked against selected civ, map, platform, build and exact script hash", () => {
  for (const [overrides, message] of [
    [{ civilization: "Franks" }, /not the selected Britons/],
    [{ map: "Arena" }, /not the selected Arabia/],
    [{ platform: "Windows" }, /platform must match/],
    [{ gameBuild: "Other build" }, /gameBuild must exactly match/],
    [{ scriptSha256: "b".repeat(64) }, /does not match the currently exported script/],
  ] as const) {
    assert.throws(
      () => parseLocalNativeRunRecord(record(overrides), "mismatch.json", context),
      message,
    );
  }

  const batch = parseLocalNativeRunRecordFiles(
    [
      { name: "valid.json", text: record() },
      { name: "not-run.json", text: blankRunRecord() },
    ],
    context,
  );
  assert.equal(batch.records.length, 1);
  assert.deepEqual(batch.errors.map((error) => error.split(":")[0]), ["not-run.json"]);
});

test("local status needs five distinct Arabia match seeds and all required checks", () => {
  const matchRuns = [1001, 1002, 1003, 1004, 1005].map((seed) =>
    parseLocalNativeRunRecord(
      record({ actualSeed: seed, runId: `match-${seed}` }),
      `match-${seed}.json`,
      context,
    ),
  );
  const duplicate = parseLocalNativeRunRecord(
    record({ actualSeed: 1001, runId: "duplicate-seed" }),
    "duplicate-seed.json",
    context,
  );
  const fullSeeds = [...matchRuns, duplicate];
  assert.match(
    localNativeResult("britons", "arabia-1v1", "Mac", context.gameBuild, scriptSha256, fullSeeds),
    /^5\/5 actual seeds · 1\/7 checks/,
  );

  const scenarioRuns = REQUIRED_CHECKS.filter((check) => check !== "load").map((check) =>
    parseLocalNativeRunRecord(
      record({
        runId: `scenario-${check}`,
        testType: "scenario",
        checks: Object.fromEntries(REQUIRED_CHECKS.map((item) => [item, item === check ? "PASS" : "NOT RUN"])),
      }),
      `scenario-${check}.json`,
      context,
    ),
  );
  assert.equal(
    localNativeResult("britons", "arabia-1v1", "Mac", context.gameBuild, scriptSha256, [...fullSeeds, ...scenarioRuns]),
    `Locally passed · ${context.gameBuild}`,
  );
  assert.equal(
    localNativeResult("britons", "arabia-1v1", "Mac", context.gameBuild, "c".repeat(64), [...fullSeeds, ...scenarioRuns]),
    "No local records for this build",
  );
});

test("failed or blocked evidence remains visible and cannot yield a local pass", () => {
  const failed = parseLocalNativeRunRecord(
    record({
      runId: "parser-failure",
      testType: "probe",
      status: "FAIL",
      actualSeed: "",
      replay: "",
      errorLog: "records/parser-error.txt",
      errors: ["Parser error at line 12"],
      actual: "The game reported a parser error at line 12.",
      checks: Object.fromEntries(REQUIRED_CHECKS.map((check) => [check, check === "load" ? "FAIL" : "NOT RUN"])),
    }),
    "parser-failure.json",
    context,
  );
  assert.equal(
    localNativeResult("britons", "arabia-1v1", "Mac", context.gameBuild, scriptSha256, [failed]),
    `Local failure · ${context.gameBuild}`,
  );
});

test("local records persist across reloads and merging a profile keeps other profile evidence", () => {
  const first = parseLocalNativeRunRecord(record(), "first.json", context);
  const secondContext: NativeRecordImportContext = {
    ...context,
    civilization: "franks",
    map: "arena-1v1",
    platform: "Windows",
    gameBuild: "Update 188500",
    scriptSha256: "d".repeat(64),
  };
  const second = parseLocalNativeRunRecord(
    record({
      civilization: "Franks",
      map: "Arena",
      platform: "Windows",
      gameBuild: secondContext.gameBuild,
      scriptSha256: secondContext.scriptSha256,
      runId: "franks-arena-win",
    }),
    "second.json",
    secondContext,
  );
  const merged = mergeLocalNativeEvidence([first], [second]);
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  };
  assert.equal(saveLocalNativeEvidence(merged, storage), true);
  assert.equal(values.has(NATIVE_RUN_RECORD_STORAGE_KEY), true);
  const reopened = loadLocalNativeEvidence(storage);
  assert.deepEqual(reopened.map((item) => item.id), merged.map((item) => item.id));
  assert.equal(reopened.length, 2);
  assert.equal(reopened[0].civilization, "britons");
  assert.equal(reopened[1].civilization, "franks");
});
