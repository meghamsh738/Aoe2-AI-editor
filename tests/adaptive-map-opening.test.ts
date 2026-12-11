import assert from "node:assert/strict";
import { test } from "node:test";
import { buildAdaptiveIR } from "../packages/compiler/v2/ir";
import { applyMapProfile } from "../packages/compiler/v2/mapProfiles";
import { createPreset } from "../packages/compiler/v2/presets";
import { evaluateAdaptive } from "../packages/compiler/v2/runtime";

const foundingTownCenter = "(building-type-count town-center > 0)";

test("Nomad emits a Town Center request from a zero-TC startup preview", () => {
  const project = applyMapProfile(createPreset("britons"), "nomad-1v1");
  const evaluation = evaluateAdaptive(project, {
    completedBuildings: { "town-center": 0 },
    pendingBuildings: {},
    canBuild: { "town-center": true },
  });

  assert.ok(
    evaluation.scheduledActions.some(
      (action) =>
        action.action === "(up-build place-normal 0 c: town-center)" &&
        action.owner === "steps.1",
    ),
    "the short opening allocation must not prevent the following TC request",
  );
  assert.ok(
    evaluation.firedRules.includes("step-map-opening-town-center-request"),
  );
});

test("Nomad requires a Dark Age founding TC even when a Castle expansion remains", () => {
  const project = applyMapProfile(createPreset("britons"), "nomad-1v1");
  project.steps = project.steps.filter(
    (step) => step.id !== "map-opening-town-center",
  );
  const expansion = project.steps.find(
    (step) =>
      step.kind === "build" &&
      step.building === "town-center" &&
      step.phase === "castle",
  );
  assert.ok(expansion, "the later Castle Age expansion remains in this project");

  const ir = buildAdaptiveIR(project);
  assert.ok(
    ir.diagnostics.some(
      (item) => item.code === "map-start-town-center" && item.path === "steps",
    ),
    "a later Town Center must not stand in for the missing starting TC",
  );

  const laterExpansion = ir.rules.find(
    (rule) => rule.id === `step-${expansion.id}-request`,
  );
  assert.ok(laterExpansion?.conditions.includes(foundingTownCenter));
});

test("Nomad holds global economy and response entry until a Town Center exists", () => {
  const project = applyMapProfile(createPreset("britons"), "nomad-1v1");
  project.steps = project.steps.filter(
    (step) =>
      !(
        step.kind === "build" &&
        ["lumber-camp", "farm"].includes(step.building)
      ),
  );
  const ir = buildAdaptiveIR(project);
  for (const id of ["economy-dark-farms", "economy-maintain-lumber-camp", "economy-housing"]) {
    const rule = ir.rules.find((candidate) => candidate.id === id);
    assert.ok(rule, `${id} rule should be present`);
    assert.ok(rule.conditions.includes(foundingTownCenter), `${id} should wait for TC`);
  }
  const entries = ir.rules.filter((rule) => rule.id.startsWith("response-") && rule.id.endsWith("-enter"));
  assert.ok(entries.length > 0);
  assert.ok(
    entries.every((rule) => rule.conditions.includes(foundingTownCenter)),
    "emergency response entry must wait until the founding TC exists",
  );
});
