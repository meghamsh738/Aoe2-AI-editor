import {
  CIVILIZATIONS,
  MAP_STYLES,
  type Civilization,
  type MapStyle,
} from "../../packages/compiler/v2/model";
import { MAP_PROFILES } from "../../packages/compiler/v2/mapProfiles";

export const PLATFORMS = ["Mac", "Windows"] as const;
export type Platform = (typeof PLATFORMS)[number];
export const ARABIA_SEEDS = [1001, 1002, 1003, 1004, 1005] as const;

/** A reviewed result is scoped to the exact native script and game build. */
export const REQUIRED_CHECKS = [
  "load", "phase-progression", "signature-army", "post-imperial",
  "recovery", "creator-limits", "unit-control",
] as const;
export type NativeCheck = typeof REQUIRED_CHECKS[number];

export const NATIVE_RUN_RECORD_STORAGE_KEY = "ai-workshop.native-run-records.v1";
export const MAX_NATIVE_RUN_RECORD_BYTES = 1_000_000;

export const NATIVE_CHECK_RESULTS = [
  "PASS",
  "FAIL",
  "BLOCKED",
  "NOT RUN",
  "NOT APPLICABLE",
] as const;
export type NativeCheckResult = (typeof NATIVE_CHECK_RESULTS)[number];
export type CompletedRunResult = "passed" | "failed" | "blocked";

export interface LocalMatchEvidence {
  id: string;
  fileName: string;
  runId: string;
  testType: "baseline" | "probe" | "scenario" | "match";
  civilization: Civilization;
  map: MapStyle;
  platform: Platform;
  gameBuild: string;
  scriptSha256: string;
  actualSeed?: number;
  checks: Record<NativeCheck, NativeCheckResult>;
  result: CompletedRunResult;
  expected: string;
  actual: string;
  errors: string[];
  observations: string[];
  evidenceReference: string;
  importedAt: string;
}

export interface NativeRecordImportContext {
  civilization: Civilization;
  map: MapStyle;
  platform: Platform;
  gameBuild: string;
  scriptSha256: string;
}

export interface NativeRecordFile {
  name: string;
  text: string;
}

export interface NativeRecordImportBatch {
  records: LocalMatchEvidence[];
  errors: string[];
}

type StorageLike = Pick<Storage, "getItem" | "setItem">;

const placeholderText = /^(?:not run|pass|fail|blocked|not applicable|n\/?a|none|null|undefined|todo|tbd|example|placeholder|synthetic|unknown|<[^>]*>)$/i;

function meaningfulText(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  if (
    !text ||
    placeholderText.test(text) ||
    /\b(?:synthetic|fixture|demo)\b/i.test(text) ||
    /^path[\\/]to[\\/]/i.test(text)
  )
    return undefined;
  return text;
}

function parseCivilization(value: unknown): Civilization | undefined {
  if (typeof value !== "string") return undefined;
  return CIVILIZATIONS.find(
    (civilization) =>
      civilization === value ||
      civilizationLabel(civilization) === value.trim(),
  );
}

function civilizationLabel(civilization: Civilization): string {
  return civilization
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function parseMap(value: unknown): MapStyle | undefined {
  if (typeof value !== "string") return undefined;
  return MAP_STYLES.find(
    (map) => map === value || MAP_PROFILES[map].label === value.trim(),
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseChecks(value: unknown): Record<NativeCheck, NativeCheckResult> {
  if (!isRecord(value)) throw new Error("checks must be an object of test results.");
  const checks = {} as Record<NativeCheck, NativeCheckResult>;
  for (const check of REQUIRED_CHECKS) {
    const raw = value[check];
    if (typeof raw !== "string" || !(NATIVE_CHECK_RESULTS as readonly string[]).includes(raw))
      throw new Error(`checks.${check} must be PASS, FAIL, BLOCKED, NOT RUN or NOT APPLICABLE.`);
    checks[check] = raw as NativeCheckResult;
  }
  return checks;
}

/** Parse one completed test-kit record, enforcing the currently selected run context. */
export function parseLocalNativeRunRecord(
  text: string,
  fileName: string,
  context: NativeRecordImportContext,
): LocalMatchEvidence {
  if (new TextEncoder().encode(text).byteLength > MAX_NATIVE_RUN_RECORD_BYTES)
    throw new Error("run-record JSON is larger than 1 MB.");
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch {
    throw new Error("file is not valid JSON.");
  }
  if (!isRecord(value)) throw new Error("run-record must contain a JSON object.");

  const status = typeof value.status === "string" ? value.status.trim().toUpperCase() : "";
  if (status === "NOT RUN" || !status)
    throw new Error("status is NOT RUN or blank; only completed records can be imported.");
  if (status !== "PASS" && status !== "FAIL" && status !== "BLOCKED")
    throw new Error("status must be PASS, FAIL or BLOCKED for an imported record.");

  const runId = meaningfulText(value.runId);
  if (!runId) throw new Error("runId is blank or still a placeholder.");
  if (runId.length > 120) throw new Error("runId must be 120 characters or fewer.");
  const testTypeText = meaningfulText(value.testType)?.toLowerCase();
  if (!testTypeText || !["baseline", "probe", "scenario", "match"].includes(testTypeText))
    throw new Error("testType must be baseline, probe, scenario or match.");

  const civilization = parseCivilization(value.civilization);
  if (!civilization) throw new Error("civilization must name a supported civilization.");
  if (civilization !== context.civilization)
    throw new Error(`record is for ${civilizationLabel(civilization)}, not the selected ${civilizationLabel(context.civilization)}.`);

  const map = parseMap(value.map);
  if (!map) throw new Error("map must name a supported test map.");
  if (map !== context.map)
    throw new Error(`record is for ${MAP_PROFILES[map].label}, not the selected ${MAP_PROFILES[context.map].label}.`);

  if (value.platform !== context.platform)
    throw new Error(`platform must match the selected ${context.platform} run.`);

  const gameBuild = meaningfulText(value.gameBuild);
  if (!gameBuild) throw new Error("gameBuild is blank or still a placeholder.");
  if (gameBuild.length > 200) throw new Error("gameBuild must be 200 characters or fewer.");
  if (gameBuild !== context.gameBuild.trim())
    throw new Error(`gameBuild must exactly match the selected build '${context.gameBuild.trim()}'.`);

  const scriptSha256 = typeof value.scriptSha256 === "string" ? value.scriptSha256.trim().toLowerCase() : "";
  if (!/^[a-f0-9]{64}$/.test(scriptSha256))
    throw new Error("scriptSha256 must be the full 64-character SHA-256 hash.");
  if (scriptSha256 !== context.scriptSha256.toLowerCase())
    throw new Error("scriptSha256 does not match the currently exported script.");

  const actualSeed = value.actualSeed === "" || value.actualSeed === null || value.actualSeed === undefined
    ? undefined
    : value.actualSeed;
  if (actualSeed !== undefined &&
      (typeof actualSeed !== "number" || !Number.isSafeInteger(actualSeed) || actualSeed < 0))
    throw new Error("actualSeed must be a non-negative integer from the game.");
  if (status === "PASS" && actualSeed === undefined)
    throw new Error("a passing record needs the actualSeed observed in game.");

  const checks = parseChecks(value.checks);
  const passedChecks = REQUIRED_CHECKS.filter((check) => checks[check] === "PASS");
  const failedChecks = REQUIRED_CHECKS.filter((check) => checks[check] === "FAIL");
  const blockedChecks = REQUIRED_CHECKS.filter((check) => checks[check] === "BLOCKED");
  if (status === "PASS" && !passedChecks.length)
    throw new Error("a passing record needs at least one required check marked PASS.");
  if (status === "PASS" && (failedChecks.length || blockedChecks.length))
    throw new Error("status PASS conflicts with a failed or blocked required check.");
  if (status === "FAIL" && !failedChecks.length && !meaningfulText(value.errorLog) &&
      !(Array.isArray(value.errors) && value.errors.some(meaningfulText)))
    throw new Error("a failed record needs a failed check or a documented error.");

  const replay = meaningfulText(value.replay);
  const save = meaningfulText(value.save);
  const errorLog = meaningfulText(value.errorLog);
  const errors = Array.isArray(value.errors) ? value.errors.filter(meaningfulText) : [];
  const expected = meaningfulText(value.expected);
  const actual = meaningfulText(value.actual);
  const observations = Array.isArray(value.observations)
    ? value.observations.filter(meaningfulText).slice(0, 20).map((text) => text.slice(0, 500))
    : [];
  if (status === "PASS" && (!expected || !actual))
    throw new Error("a passing record needs the expected and observed behavior written down.");
  if (status === "PASS" && (errorLog || errors.length))
    throw new Error("status PASS conflicts with a recorded error; mark the run FAIL or resolve the error.");
  const evidenceReference = replay ?? save ?? errorLog ?? errors[0];
  if (!evidenceReference)
    throw new Error("add a replay, save or error reference before importing this record.");

  const result: CompletedRunResult = status === "PASS" ? "passed" : status === "FAIL" ? "failed" : "blocked";
  const id = JSON.stringify([
    civilization,
    map,
    context.platform,
    gameBuild,
    scriptSha256,
    runId,
  ]);
  return {
    id,
    fileName: fileName.slice(0, 240),
    runId: runId.slice(0, 120),
    testType: testTypeText as LocalMatchEvidence["testType"],
    civilization,
    map,
    platform: context.platform,
    gameBuild: gameBuild.slice(0, 200),
    scriptSha256,
    ...(actualSeed === undefined ? {} : { actualSeed }),
    checks,
    result,
    expected: (expected ?? "").slice(0, 500),
    actual: (actual ?? "").slice(0, 1000),
    errors: errors.slice(0, 20).map((error) => error.slice(0, 500)),
    observations,
    evidenceReference: evidenceReference.slice(0, 500),
    importedAt: new Date().toISOString(),
  };
}

/** Keep good files from a multi-file selection even when another file is invalid. */
export function parseLocalNativeRunRecordFiles(
  files: readonly NativeRecordFile[],
  context: NativeRecordImportContext,
): NativeRecordImportBatch {
  const records: LocalMatchEvidence[] = [];
  const errors: string[] = [];
  for (const file of files) {
    try {
      records.push(parseLocalNativeRunRecord(file.text, file.name, context));
    } catch (error) {
      errors.push(`${file.name}: ${error instanceof Error ? error.message : "could not read this record."}`);
    }
  }
  return { records, errors };
}

/** Merge by run identity so importing a corrected record updates it without deleting other profiles. */
export function mergeLocalNativeEvidence(
  existing: readonly LocalMatchEvidence[],
  incoming: readonly LocalMatchEvidence[],
): LocalMatchEvidence[] {
  const records = new Map(existing.map((record) => [record.id, record]));
  incoming.forEach((record) => records.set(record.id, record));
  return [...records.values()];
}

function defaultLocalStorage(): StorageLike | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

function isStoredLocalEvidence(item: unknown): item is LocalMatchEvidence {
  if (!isRecord(item) || !isRecord(item.checks)) return false;
  const checks = item.checks;
  return (
    typeof item.id === "string" &&
    typeof item.fileName === "string" &&
    typeof item.runId === "string" &&
    ["baseline", "probe", "scenario", "match"].includes(String(item.testType)) &&
    CIVILIZATIONS.includes(item.civilization as Civilization) &&
    MAP_STYLES.includes(item.map as MapStyle) &&
    PLATFORMS.includes(item.platform as Platform) &&
    typeof item.gameBuild === "string" &&
    typeof item.scriptSha256 === "string" &&
    /^[a-f0-9]{64}$/.test(item.scriptSha256) &&
    (item.actualSeed === undefined || (typeof item.actualSeed === "number" && Number.isSafeInteger(item.actualSeed) && item.actualSeed >= 0)) &&
    REQUIRED_CHECKS.every((check) => {
      const result = checks[check];
      return typeof result === "string" && (NATIVE_CHECK_RESULTS as readonly string[]).includes(result);
    }) &&
    ["passed", "failed", "blocked"].includes(String(item.result)) &&
    typeof item.expected === "string" &&
    typeof item.actual === "string" &&
    Array.isArray(item.errors) && item.errors.every((message) => typeof message === "string") &&
    Array.isArray(item.observations) && item.observations.every((message) => typeof message === "string") &&
    typeof item.evidenceReference === "string" &&
    typeof item.importedAt === "string"
  );
}

export function loadLocalNativeEvidence(storage = defaultLocalStorage()): LocalMatchEvidence[] {
  try {
    const raw = storage?.getItem(NATIVE_RUN_RECORD_STORAGE_KEY);
    if (!raw) return [];
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return value.filter(isStoredLocalEvidence);
  } catch {
    return [];
  }
}

export function saveLocalNativeEvidence(
  records: readonly LocalMatchEvidence[],
  storage = defaultLocalStorage(),
): boolean {
  if (!storage) return false;
  storage.setItem(NATIVE_RUN_RECORD_STORAGE_KEY, JSON.stringify(records));
  return true;
}

/** Local evidence is intentionally shown separately from reviewed evidence. */
export function localNativeResult(
  civilization: Civilization,
  map: MapStyle,
  platform: Platform,
  gameBuild: string,
  scriptSha256: string,
  evidence: readonly LocalMatchEvidence[],
): string {
  if (!gameBuild.trim()) return "Choose the tested game build";
  if (!/^[a-f0-9]{64}$/i.test(scriptSha256)) return "Current script hash unavailable";
  const current = evidence.filter(
    (row) => row.civilization === civilization &&
      row.map === map &&
      row.platform === platform &&
      row.gameBuild === gameBuild.trim() &&
      row.scriptSha256 === scriptSha256.toLowerCase(),
  );
  if (!current.length) return "No local records for this build";
  if (current.some((row) => row.result === "failed")) return `Local failure · ${gameBuild.trim()}`;
  if (current.some((row) => row.result === "blocked")) return `Local test blocked · ${gameBuild.trim()}`;
  const matchRuns = current.filter((row) => row.result === "passed" && row.testType === "match" && row.actualSeed !== undefined);
  const seedCount = new Set(matchRuns.map((row) => row.actualSeed)).size;
  const seedRequirement = map === "arabia-1v1" ? ARABIA_SEEDS.length : 1;
  const passedChecks = new Set(
    current.flatMap((row) => REQUIRED_CHECKS.filter((check) => row.result === "passed" && row.checks[check] === "PASS")),
  );
  if (seedCount < seedRequirement || REQUIRED_CHECKS.some((check) => !passedChecks.has(check)))
    return `${seedCount}/${seedRequirement} actual seeds · ${passedChecks.size}/${REQUIRED_CHECKS.length} checks · ${gameBuild.trim()}`;
  return `Locally passed · ${gameBuild.trim()}`;
}

export interface MatchEvidence {
  civilization: Civilization;
  map: MapStyle;
  platform: Platform;
  gameBuild: string;
  scriptSha256: string;
  actualSeed: number;
  record: string;
  checks: readonly NativeCheck[];
  result: "passed" | "failed" | "blocked";
}

// Add reviewed records here after receiving their matching save, replay or error.
export const reviewedMatches: readonly MatchEvidence[] = [];
export function nativeResult(
  civilization: Civilization,
  map: MapStyle,
  platform: Platform,
  scriptSha256: string,
  evidence: readonly MatchEvidence[] = reviewedMatches,
): string {
  const relevant = evidence.filter(
    (row) =>
      row.civilization === civilization &&
      row.map === map &&
      row.platform === platform &&
      row.scriptSha256 === scriptSha256 &&
      row.gameBuild &&
      row.record,
  );
  if (!relevant.length) return "Untested";
  const build = relevant[relevant.length - 1].gameBuild;
  const current = relevant.filter((row) => row.gameBuild === build);
  if (current.some((row) => row.result === "failed"))
    return `Failed · ${build}`;
  if (current.some((row) => row.result === "blocked"))
    return `Blocked · ${build}`;
  const count = new Set(current.map((row) => row.actualSeed)).size;
  const required = map === "arabia-1v1" ? ARABIA_SEEDS.length : 1;
  if (count < required) return `${count}/${required} seeds · ${build}`;
  const passedChecks = new Set(current.flatMap(row => row.checks));
  if (REQUIRED_CHECKS.some(check => !passedChecks.has(check)))
    return `Checks pending · ${build}`;
  return `Passed · ${build}`;
}
