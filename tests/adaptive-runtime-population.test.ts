import assert from "node:assert/strict";
import { test } from "node:test";
import { createPreset } from "../packages/compiler/v2/presets";
import {
  defaultAdaptiveSituation,
  evaluateAdaptive,
} from "../packages/compiler/v2/runtime";

function rangedProductionProject() {
  const project = createPreset("britons");
  project.steps = [
    {
      id: "produce-ranged-army",
      label: "Train the ranged army",
      phase: "feudal",
      priority: 90,
      enabled: true,
      kind: "train",
      unit: "archer",
      count: 200,
      productionBuilding: "archery-range",
    },
  ];
  project.responses = project.responses.filter((response) =>
    response.actions.every((action) => action.kind !== "pivot"),
  );
  project.phases.postImperial.milestone = undefined;
  return project;
}

test("the decision preview counts military and villager queues against housing space", () => {
  const project = rangedProductionProject();
  const result = evaluateAdaptive(project, {
    ...structuredClone(defaultAdaptiveSituation),
    age: "feudal",
    villagers: 3,
    queuedVillagers: 1,
    completedBuildings: { "town-center": 1, "archery-range": 1 },
    canTrain: { archer: true },
    completedUnits: { villager: 3, "scout-cavalry-line": 1 },
    queuedUnits: { archer: 194 },
  });

  assert.ok(
    result.scheduledActions.some(
      (action) => action.action.startsWith("(up-train 0 c:"),
    ),
    "one available population slot can hold one additional archer",
  );
  assert.equal(
    result.scheduledActions.filter((action) => action.action.startsWith("(up-train 0 c:")).length,
    1,
    "the request rule and maintain rule must not issue two trains in one pass",
  );

  const full = evaluateAdaptive(project, {
    ...structuredClone(defaultAdaptiveSituation),
    age: "feudal",
    villagers: 3,
    queuedVillagers: 1,
    completedBuildings: { "town-center": 1, "archery-range": 1 },
    canTrain: { archer: true },
    completedUnits: { villager: 3, "scout-cavalry-line": 1 },
    queuedUnits: { archer: 195 },
  });
  assert.ok(
    !full.scheduledActions.some(
      (action) => action.action.startsWith("(up-train 0 c:"),
    ),
    "a full 200-population queue must not allow another unit",
  );
});
