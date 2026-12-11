import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import {
  applyMapProfile,
  MAP_PROFILES,
  MAP_STYLES,
} from "../packages/compiler/v2/mapProfiles";
import { buildAdaptiveIR } from "../packages/compiler/v2/ir";
import {
  parseAdaptiveProject,
  scenarioSchema,
  type MapStyle,
  validateAdaptiveProject,
} from "../packages/compiler/v2/model";

const readBritonsProject = () =>
  parseAdaptiveProject(
    readFileSync(
      "examples/adaptive/Greenwood Adaptive Archers.workshop.json",
      "utf8",
    ),
  );

test("each skirmish map has a profile and is accepted by the v2 scenario schema", () => {
  assert.deepEqual(Object.keys(MAP_PROFILES).sort(), [...MAP_STYLES].sort());

  for (const mapStyle of MAP_STYLES) {
    const profile = MAP_PROFILES[mapStyle];
    assert.ok(profile.label.length > 0);
    assert.ok(profile.description.length > 0);
    assert.ok(profile.uncertainty.length > 0);
    assert.equal(profile.status, "test-build");
    assert.equal(
      scenarioSchema.safeParse({
        mapStyle,
        playerCount: 2,
        resources: "standard",
        startingAge: "dark",
        populationLimit: 200,
      }).success,
      true,
    );
  }
});

test("the Nomad profile declares its missing starting Town Center", () => {
  assert.equal(MAP_PROFILES["nomad-1v1"].townCenterStart, "absent");
  const project = applyMapProfile(readBritonsProject(), "nomad-1v1");
  assert.equal(
    project.placements.find((placement) => placement.id === "wood-camp")
      ?.anchor,
    "home-town-center",
  );
  assert.ok(
    !validateAdaptiveProject(project).some(
      (diagnostic) => diagnostic.code === "placement-field",
    ),
    "the post-TC woodline placement should not contain ignored fields",
  );
});

test("MegaRandom keeps the starting Town Center uncertain", () => {
  assert.equal(MAP_PROFILES["mega-random-1v1"].townCenterStart, "variable");
});

test("each map profile creates a valid native-rule strategy copy", () => {
  const baseline = readBritonsProject();

  for (const mapStyle of MAP_STYLES) {
    const project = applyMapProfile(baseline, mapStyle);
    const errors = buildAdaptiveIR(project).diagnostics.filter(
      (diagnostic) => diagnostic.severity === "error",
    );

    assert.equal(project.scenario.mapStyle, mapStyle);
    assert.deepEqual(errors, [], `${mapStyle} should compile`);
  }

  assert.equal(baseline.scenario.mapStyle, "arabia-1v1");
});

test("Arena and Arabian Desert use distinct placement and economy priorities", () => {
  const arena = applyMapProfile(readBritonsProject(), "arena-1v1");
  const desert = applyMapProfile(readBritonsProject(), "arabian-desert-1v1");

  const arenaRange = arena.placements.find((item) => item.id === "forward-range");
  const desertRange = desert.placements.find(
    (item) => item.id === "forward-range",
  );
  assert.equal(arenaRange?.anchor, "production");
  assert.equal(desertRange?.anchor, "production");
  assert.notEqual(
    arena.phases.feudal.resources.gold,
    readBritonsProject().phases.feudal.resources.gold,
  );
  assert.notEqual(
    desert.phases.feudal.resources.wood,
    readBritonsProject().phases.feudal.resources.wood,
  );
  assert.notDeepEqual(
    arena.phases.feudal.resources,
    desert.phases.feudal.resources,
  );
});

test("Nomad and MegaRandom gate the regular build order behind a Town Center", () => {
  for (const mapStyle of ["nomad-1v1", "mega-random-1v1"] satisfies MapStyle[]) {
    const project = applyMapProfile(readBritonsProject(), mapStyle);
    const townCenterIndex = project.steps.findIndex(
      (step) =>
        step.kind === "build" &&
        step.building === "town-center" &&
        step.id === "map-opening-town-center",
    );

    assert.equal(project.steps[0]?.id, "map-opening-allocation");
    assert.equal(project.steps[townCenterIndex + 1]?.id, "map-opening-allocation-reset");
    assert.equal(
      project.steps[townCenterIndex]?.kind === "build"
        ? project.steps[townCenterIndex].builderCount
        : undefined,
      3,
    );
    assert.ok(townCenterIndex > 0);

    const compiled = buildAdaptiveIR(project);
    assert.ok(
      compiled.rules.some(
        (rule) => rule.id === "step-map-opening-town-center-observe",
      ),
      `${mapStyle} should wait for the Town Center outcome`,
    );
    assert.ok(
      compiled.rules.some((rule) =>
        rule.actions.includes("(up-assign-builders c: town-center c: 3)"),
      ),
      `${mapStyle} should use the configured three builders for its opening Town Center`,
    );
    assert.ok(
      compiled.rules.find((rule) => rule.id === "step-lumber-camp-request")
        ?.conditions.some((condition) => /^\(goal \d+ 2\)$/.test(condition)),
      `${mapStyle} should gate normal work behind the opening milestones`,
    );
    assert.ok(
      compiled.rules
        .find((rule) => rule.id === "step-lumber-camp-request")
        ?.conditions.includes("(building-type-count town-center > 0)"),
      `${mapStyle} should wait until the opening Town Center exists`,
    );
    const lumberStepIndex = project.steps.findIndex((step) => step.id === "lumber-camp");
    assert.ok(lumberStepIndex > townCenterIndex);
  }
});
