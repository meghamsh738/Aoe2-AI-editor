import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CIVILIZATION_CATALOG,
  UNIT_METADATA,
} from "../packages/compiler/v2/catalog";
import { buildAdaptiveIR } from "../packages/compiler/v2/ir";
import { createPreset } from "../packages/compiler/v2/presets";
import {
  defaultAdaptiveSituation,
  evaluateAdaptive,
} from "../packages/compiler/v2/runtime";

test("Portuguese siege control follows an authored post-Imperial siege step", () => {
  const project = createPreset("portuguese");
  const ir = buildAdaptiveIR(project);

  assert.equal(ir.microOwners.siege?.unit, "trebuchet");
  assert.ok(
    ir.rules.some((rule) => rule.id === "micro-siege-setup"),
    "the preset's Trebuchet plan should have a supported siege controller",
  );
  assert.ok(
    !ir.diagnostics.some(
      (diagnostic) =>
        diagnostic.code === "micro-unit-unavailable" &&
        diagnostic.path === "micro.siege",
    ),
  );
});

test("export diagnoses response orders for units the selected civilization cannot control", () => {
  const project = createPreset("britons");
  project.responses[0].actions.push({
    kind: "retreat",
    unit: "organ-gun",
    priority: 50,
  });

  const ir = buildAdaptiveIR(project);
  assert.ok(
    ir.diagnostics.some(
      (diagnostic) =>
        diagnostic.code === "catalog-response-unit" &&
        diagnostic.path.startsWith("responses.0.actions."),
    ),
    "a response cannot silently import another civilization's unique army",
  );
});

test("a temporary order pauses only the micro controller that owns its unit line", () => {
  const project = createPreset("franks");
  project.responses = [
    {
      id: "pause-knights",
      label: "Retreat the cavalry",
      enabled: true,
      priority: 90,
      trigger: {
        kind: "raid",
        sustainedSeconds: 1,
        observation: "observed",
      },
      actions: [{ kind: "retreat", unit: "knight-line", priority: 100 }],
      recovery: { kind: "timeout", afterSeconds: 10 },
      cooldownSeconds: 15,
      limits: {
        maxDurationSeconds: 30,
        maxWorkers: 0,
        emergencySpend: { food: 0, wood: 0, gold: 0, stone: 0 },
        allowPivot: false,
      },
    },
  ];
  project.micro.melee.enabled = true;
  project.micro.screening.enabled = true;

  const ir = buildAdaptiveIR(project);
  const activeGoal = ir.responseGoals["pause-knights"].active;
  const melee = ir.rules.find((rule) => rule.id === "micro-melee-regroup");
  const screening = ir.rules.find((rule) => rule.id === "micro-screening-regroup");

  assert.ok(melee?.conditions.includes(`(goal ${activeGoal} 0)`));
  assert.ok(screening);
  assert.ok(
    !screening.conditions.includes(`(goal ${activeGoal} 0)`),
    "unrelated custom groups keep working while this temporary response owns cavalry",
  );
});

test("basic Archers cannot satisfy an Arbalest outcome", () => {
  const project = createPreset("britons");
  project.phases.postImperial.milestone = undefined;
  project.responses = [];
  project.steps = [
    {
      id: "crossbow-research",
      label: "Research Crossbowman",
      phase: "castle",
      priority: 90,
      enabled: true,
      kind: "research",
      research: "ri-crossbow",
    },
    {
      id: "arbalest-research",
      label: "Research Arbalest",
      phase: "imperial",
      priority: 90,
      enabled: true,
      kind: "research",
      research: "ri-arbalest",
    },
    {
      id: "arbalest-target",
      label: "Train ten Arbalests",
      phase: "imperial",
      priority: 90,
      enabled: true,
      kind: "train",
      unit: "arbalest",
      count: 10,
      productionBuilding: "archery-range",
    },
  ];

  const ir = buildAdaptiveIR(project);
  const observe = ir.rules.find(
    (rule) => rule.id === "step-arbalest-target-observe",
  );
  assert.ok(observe?.conditions.includes("(unit-type-count arbalest >= 10)"));

  const preview = evaluateAdaptive(project, {
    ...structuredClone(defaultAdaptiveSituation),
    age: "imperial",
    villagers: 80,
    completedBuildings: { "town-center": 1, "archery-range": 1 },
    completedUnits: { villager: 80, archer: 10 },
    completedResearch: ["ri-crossbow", "ri-arbalest"],
  });
  assert.notEqual(
    preview.steps.find((step) => step.id === "arbalest-target")?.status,
    "completed",
  );
});

test("an Imperial Halberdier upgrade cannot be scheduled as a Castle outcome", () => {
  const project = createPreset("byzantines");
  project.phases.postImperial.milestone = undefined;
  project.responses = [];
  project.steps = [
    {
      id: "early-halberdier",
      label: "Train Halberdiers too early",
      phase: "castle",
      priority: 90,
      enabled: true,
      kind: "train",
      unit: "halberdier",
      count: 8,
      productionBuilding: "barracks",
    },
    {
      id: "halberdier-research",
      label: "Research Halberdier",
      phase: "imperial",
      priority: 90,
      enabled: true,
      kind: "research",
      research: "ri-halberdier",
    },
  ];

  const error = buildAdaptiveIR(project).diagnostics.find(
    (diagnostic) => diagnostic.code === "catalog-unit-age",
  );
  assert.equal(error?.path, "steps.0.phase");
  assert.match(error?.message ?? "", /until imperial Age/i);
});

test("enemy unique-unit observation uses its exact enemy ID, not our unique-line alias", () => {
  const project = createPreset("britons");
  const enemyUnit = CIVILIZATION_CATALOG.britons.uniqueUnit;
  const enemyToken = UNIT_METADATA[enemyUnit].enemyNativeToken;
  assert.ok(enemyToken, "the pinned unit table supplies an exact opponent ID");
  project.responses = [
    {
      id: "counter-mirror-unique",
      label: "Answer the enemy's Longbowmen",
      enabled: true,
      priority: 95,
      trigger: {
        kind: "counter-army",
        unit: enemyUnit,
        threshold: 2,
        sustainedSeconds: 0,
        observation: "observed",
      },
      actions: [{ kind: "retreat", unit: enemyUnit, priority: 100 }],
      recovery: { kind: "threshold", threshold: 1 },
      cooldownSeconds: 30,
      limits: {
        maxDurationSeconds: 60,
        maxWorkers: 0,
        emergencySpend: { food: 0, wood: 0, gold: 0, stone: 0 },
        allowPivot: false,
      },
    },
  ];

  const ir = buildAdaptiveIR(project);
  const enter = ir.rules.find(
    (rule) => rule.id === "response-counter-mirror-unique-enter",
  );
  assert.ok(enter?.conditions.includes(`(up-unit-type-in-town c: ${enemyToken} >= 2)`));
  assert.ok(
    !enter?.conditions.some((condition) => condition.includes("my-unique-unit-line")),
  );

  const preview = evaluateAdaptive(project, {
    ...structuredClone(defaultAdaptiveSituation),
    gameSeconds: 100,
    age: "castle",
    enemyUnitsInTown: { [enemyUnit]: 2 },
    sightedAt: { [enemyUnit]: 100 },
  });
  assert.equal(preview.responses[0]?.active, true);
});
