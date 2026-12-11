import assert from "node:assert/strict";
import { test } from "node:test";
import {
  assertProjectJsonSize,
  projectJsonByteLength,
  serializeProjectJson,
  LEGACY_PROJECT_MAX_BYTES,
  ADAPTIVE_PROJECT_MAX_BYTES,
} from "../packages/compiler/projectJson";
import { defaultProject, parseProject } from "../packages/compiler/model";
import { parseAdaptiveProject } from "../packages/compiler/v2/model";
import { createPreset } from "../packages/compiler/v2/presets";

test("JSON serializer keeps readable output when it fits and compacts at the byte limit", () => {
  const project = { label: "Strategy 🌍", detail: "x".repeat(80) };
  const formatted = JSON.stringify(project, null, 2);
  const compact = JSON.stringify(project);
  const formattedBytes = projectJsonByteLength(formatted);
  const compactBytes = projectJsonByteLength(compact);

  assert.equal(serializeProjectJson(project, formattedBytes, "project"), formatted);
  const compactFallback = serializeProjectJson(
    project,
    formattedBytes - 1,
    "project",
  );
  assert.equal(compactFallback, compact);
  assert.ok(projectJsonByteLength(compactFallback) <= formattedBytes - 1);
  assert.throws(
    () => serializeProjectJson(project, compactBytes - 1, "project"),
    /too large to save/,
  );
});

test("both project parsers count UTF-8 bytes instead of JavaScript characters", () => {
  const legacyLimit = "🌍".repeat(LEGACY_PROJECT_MAX_BYTES / 4 + 1);
  assert.ok(legacyLimit.length < LEGACY_PROJECT_MAX_BYTES);
  assert.ok(projectJsonByteLength(legacyLimit) > LEGACY_PROJECT_MAX_BYTES);
  assert.throws(() => parseProject(legacyLimit), /too large/);

  const adaptiveLimit = "🌍".repeat(ADAPTIVE_PROJECT_MAX_BYTES / 4 + 1);
  assert.ok(adaptiveLimit.length < ADAPTIVE_PROJECT_MAX_BYTES);
  assert.ok(projectJsonByteLength(adaptiveLimit) > ADAPTIVE_PROJECT_MAX_BYTES);
  assert.throws(() => parseAdaptiveProject(adaptiveLimit), /too large/);
});

test("both parsers accept files exactly at their byte limit", () => {
  const legacyText = JSON.stringify(defaultProject);
  const legacyBoundary = legacyText.padEnd(LEGACY_PROJECT_MAX_BYTES, " ");
  assert.equal(projectJsonByteLength(legacyBoundary), LEGACY_PROJECT_MAX_BYTES);
  assert.deepEqual(parseProject(legacyBoundary), defaultProject);
  assert.throws(() => parseProject(`${legacyBoundary} `), /too large/);

  const adaptive = createPreset("britons");
  const adaptiveText = JSON.stringify(adaptive);
  const adaptiveBoundary = adaptiveText.padEnd(ADAPTIVE_PROJECT_MAX_BYTES, " ");
  assert.equal(
    projectJsonByteLength(adaptiveBoundary),
    ADAPTIVE_PROJECT_MAX_BYTES,
  );
  assert.deepEqual(parseAdaptiveProject(adaptiveBoundary), adaptive);
  assert.throws(() => parseAdaptiveProject(`${adaptiveBoundary} `), /too large/);
});

test("version-one and version-two projects remain valid after bounded save serialization", () => {
  const legacy = defaultProject;
  const legacyJson = serializeProjectJson(
    legacy,
    LEGACY_PROJECT_MAX_BYTES,
    "version-one project",
  );
  assert.deepEqual(parseProject(legacyJson), legacy);

  const adaptive = createPreset("britons");
  adaptive.steps[0].label = "採集 🏹";
  const adaptiveJson = serializeProjectJson(
    adaptive,
    ADAPTIVE_PROJECT_MAX_BYTES,
    "version-two project",
  );
  assert.deepEqual(parseAdaptiveProject(adaptiveJson), adaptive);
  assertProjectJsonSize(
    adaptiveJson,
    ADAPTIVE_PROJECT_MAX_BYTES,
    "version-two project",
  );
});
