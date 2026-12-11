import assert from "node:assert/strict";
import test from "node:test";
import {
  CIVILIZATION_CATALOG,
  BUILDING_METADATA,
  RESEARCH_METADATA,
  UNIT_METADATA,
  researchMinAgeForCivilization,
  unitMinAgeForCivilization,
} from "../packages/compiler/v2/catalog";
import {
  CIVILIZATIONS,
  MAP_STYLES,
  type AdaptiveProject,
  type AgeKey,
  type BuildingId,
  type ResearchId,
  type UnitId,
} from "../packages/compiler/v2/model";
import { MAP_PROFILES } from "../packages/compiler/v2/mapProfiles";
import { createPreset } from "../packages/compiler/v2/presets";
import { STRATEGY_PROFILES } from "../packages/compiler/v2/strategyProfiles";

type BuildingRequirement = {
  count: number;
  candidates: readonly BuildingId[];
  alternatives?: readonly BuildingRequirement[];
};

type PrerequisiteMetadata = {
  minAge?: AgeKey | "post-imperial";
  prerequisiteBuildingGroups?: readonly (readonly BuildingId[])[];
  prerequisiteResearch?: readonly ResearchId[];
};

type ReachabilityCatalog = {
  buildings: readonly BuildingId[];
  units: readonly UnitId[];
  research: readonly ResearchId[];
  uniqueUnit: UnitId;
  ageUpRequirements?: Partial<Record<ResearchId, BuildingRequirement>>;
};

type ReachabilityIssue = {
  stepId: string;
  code: string;
  message: string;
};

const ageRank: Record<string, number> = {
  dark: 0,
  "dark-age": 0,
  feudal: 1,
  "feudal-age": 1,
  castle: 2,
  "castle-age": 2,
  imperial: 3,
  "imperial-age": 3,
  postimperial: 3,
  "post-imperial": 3,
};

const ageResearch: Partial<Record<ResearchId, number>> = {
  "feudal-age": 1,
  "castle-age": 2,
  "imperial-age": 3,
};

function normalizedAgeRank(age: string | undefined): number {
  if (!age) return 0;
  const key = age.toLowerCase().replaceAll(" ", "-");
  return ageRank[key] ?? ageRank[key.replace(/-age$/, "")] ?? 0;
}

function buildingRequirementMet(
  requirement: BuildingRequirement,
  built: ReadonlyMap<BuildingId, number>,
  civ: ReachabilityCatalog,
): boolean {
  if (requirement.count <= 0) return true;
  const available = new Set(civ.buildings);
  const distinctCompleted = new Set(
    requirement.candidates.filter(
      (building) => available.has(building) && (built.get(building) ?? 0) > 0,
    ),
  );
  if (distinctCompleted.size >= requirement.count) return true;
  return (requirement.alternatives ?? []).some((alternative) =>
    buildingRequirementMet(alternative, built, civ),
  );
}

function unmetBuildingGroups(
  groups: readonly (readonly BuildingId[])[] | undefined,
  built: ReadonlyMap<BuildingId, number>,
  civ: ReachabilityCatalog,
): string[][] {
  const available = new Set(civ.buildings);
  return (groups ?? [])
    .filter(
      (group) =>
        !group.some(
          (building) =>
            available.has(building) && (built.get(building) ?? 0) > 0,
        ),
    )
    .map((group) => group.filter((building) => available.has(building)));
}

function analyzeReachability(project: AdaptiveProject): ReachabilityIssue[] {
  // This is a static authored-order walk: an enabled build step makes its
  // target available to later steps only when that step's own prerequisites
  // are reachable. It does not simulate construction time or game execution.
  const civilization = project.civilization;
  const map = project.scenario.mapStyle;
  const civ = CIVILIZATION_CATALOG[civilization] as ReachabilityCatalog;
  const buildings = BUILDING_METADATA as Record<
    BuildingId,
    PrerequisiteMetadata
  >;
  const research = RESEARCH_METADATA as Record<
    ResearchId,
    PrerequisiteMetadata & {
      productionBuildings?: readonly BuildingId[];
      minimumBuildingsFrom?: BuildingRequirement;
    }
  >;
  const units = UNIT_METADATA as Record<
    UnitId,
    PrerequisiteMetadata & { productionBuildings: readonly BuildingId[] }
  >;
  const issues: ReachabilityIssue[] = [];
  const built = new Map<BuildingId, number>();
  const completedResearch = new Set<ResearchId>();
  const townCenterStart = MAP_PROFILES[map].townCenterStart === "present" ? 1 : 0;
  if (townCenterStart) built.set("town-center", townCenterStart);

  let currentAge = 0;

  const checkCommonPrerequisites = (
    stepId: string,
    metadata: PrerequisiteMetadata,
  ): boolean => {
    let reachable = true;
    const minAge = normalizedAgeRank(metadata.minAge);
    if (minAge > currentAge) {
      reachable = false;
      issues.push({
        stepId,
        code: "age-unavailable",
        message: `Needs age rank ${minAge} before rank ${currentAge} is reached.`,
      });
    }
    for (const group of unmetBuildingGroups(
      metadata.prerequisiteBuildingGroups,
      built,
      civ,
    )) {
      reachable = false;
      issues.push({
        stepId,
        code: "building-prerequisite",
        message: `No earlier reachable build step satisfies ${group.join(" or ") || "the catalog prerequisite"}.`,
      });
    }
    for (const prerequisite of metadata.prerequisiteResearch ?? [])
      if (!completedResearch.has(prerequisite)) {
        reachable = false;
        issues.push({
          stepId,
          code: "research-prerequisite",
          message: `Research ${prerequisite} has no earlier enabled research step.`,
        });
      }
    return reachable;
  };

  for (const step of project.steps) {
    if (!step.enabled) continue;

    if (step.kind === "build") {
      const metadata = buildings[step.building];
      assert.ok(metadata, `${civilization}/${map}/${step.id}: missing building metadata`);
      if (!civ.buildings.includes(step.building)) {
        issues.push({
          stepId: step.id,
          code: "building-unavailable",
          message: `${step.building} is not available to this civilization.`,
        });
        continue;
      }
      const isMapOpeningTownCenter =
        step.id === "map-opening-town-center" &&
        step.building === "town-center" &&
        (map === "nomad-1v1" || map === "mega-random-1v1");
      const reachable = isMapOpeningTownCenter || checkCommonPrerequisites(step.id, metadata);
      if (!reachable) continue;
      built.set(
        step.building,
        Math.max(built.get(step.building) ?? 0, step.count),
      );
      continue;
    }

    if (step.kind === "research") {
      const metadata = research[step.research];
      assert.ok(metadata, `${civilization}/${map}/${step.id}: missing research metadata`);
      if (!civ.research.includes(step.research)) {
        issues.push({
          stepId: step.id,
          code: "research-unavailable",
          message: `${step.research} is not available to this civilization.`,
        });
        continue;
      }
      let reachable = checkCommonPrerequisites(step.id, {
        ...metadata,
        minAge: researchMinAgeForCivilization(civilization, step.research),
      });
      const researchProducers = (metadata.productionBuildings ?? []).filter(
        (building) => civ.buildings.includes(building),
      );
      if (
        (metadata.productionBuildings?.length ?? 0) > 0 &&
        !researchProducers.some((building) => (built.get(building) ?? 0) > 0)
      ) {
        reachable = false;
        issues.push({
          stepId: step.id,
          code: "research-producer",
          message: `No earlier reachable build step provides a supported producer for ${step.research} (needs ${researchProducers.join(" or ") || "a producer allowed by the catalog"}).`,
        });
      }

      const targetAge = ageResearch[step.research];
      if (targetAge !== undefined) {
        const requirement =
          civ.ageUpRequirements?.[step.research] ??
          metadata.minimumBuildingsFrom;
        assert.ok(
          requirement,
          `${civilization}/${map}/${step.id}: missing age-up building requirement metadata`,
        );
        const canAdvance = buildingRequirementMet(requirement, built, civ);
        if (!canAdvance) {
          reachable = false;
          issues.push({
            stepId: step.id,
            code: "age-up-buildings",
            message: `No earlier reachable build steps create an eligible set for the ${step.research} requirement.`,
          });
        }
        if (reachable && canAdvance) currentAge = Math.max(currentAge, targetAge);
      }

      if (reachable) completedResearch.add(step.research);
      continue;
    }

    if (step.kind === "train") {
      const metadata = units[step.unit];
      assert.ok(metadata, `${civilization}/${map}/${step.id}: missing unit metadata`);
      if (!civ.units.includes(step.unit)) {
        issues.push({
          stepId: step.id,
          code: "unit-unavailable",
          message: `${step.unit} is not available to this civilization.`,
        });
        continue;
      }
      checkCommonPrerequisites(step.id, {
        ...metadata,
        minAge: unitMinAgeForCivilization(civilization, step.unit),
      });
      const availableProducers = metadata.productionBuildings.filter((building) =>
        civ.buildings.includes(building),
      );
      const producers = step.productionBuilding
        ? [step.productionBuilding]
        : availableProducers;
      if (
        !availableProducers.length ||
        !producers.some(
          (building) =>
            availableProducers.includes(building) &&
            (built.get(building) ?? 0) > 0,
        ) ||
        (step.productionBuilding &&
          !availableProducers.includes(step.productionBuilding))
      )
        issues.push({
          stepId: step.id,
          code: "unit-producer",
          message: `No earlier reachable supported production building is available for ${step.unit}.`,
        });
    }
  }

  const primaryArmy = STRATEGY_PROFILES[civilization].primaryArmy;
  if (!civ.units.includes(primaryArmy))
    issues.push({
      stepId: primaryArmy,
      code: "primary-army-unavailable",
      message: "The strategy profile selects a primary army line absent from the civilization catalog.",
    });
  const strategyArmy = [
    primaryArmy,
    ...STRATEGY_PROFILES[civilization].supportArmy,
  ];
  for (const unit of strategyArmy) {
    const hasOrder = project.steps.some(
      (step) => step.enabled && step.kind === "train" && step.unit === unit,
    );
    if (!hasOrder)
      issues.push({
        stepId: unit,
        code: unit === primaryArmy ? "missing-primary-army-order" : "missing-support-army-order",
        message: unit === primaryArmy
          ? "The preset never trains the primary army line selected by its strategy profile."
          : "The preset never trains a support army line selected by its strategy profile.",
      });
  }

  return issues;
}

test("every civilization and map preset has reachable build, age, research, and army prerequisites", () => {
  for (const civilization of CIVILIZATIONS) {
    for (const map of MAP_STYLES) {
      const project = createPreset(civilization, map);
      assert.equal(project.civilization, civilization);
      assert.equal(project.scenario.mapStyle, map);
      assert.deepEqual(
        analyzeReachability(project),
        [],
        `${civilization}/${map} has an unreachable authored order`,
      );
    }
  }
});

test("age-up requirements need distinct building types and allow the Imperial Castle alternative", () => {
  const feudalRequirement = RESEARCH_METADATA["feudal-age"].minimumBuildingsFrom;
  const imperialRequirement = RESEARCH_METADATA["imperial-age"].minimumBuildingsFrom;
  assert.ok(feudalRequirement);
  assert.ok(imperialRequirement);

  const oneBuildingTypeTwice = new Map<BuildingId, number>([["mill", 2]]);
  assert.equal(
    buildingRequirementMet(
      feudalRequirement,
      oneBuildingTypeTwice,
      CIVILIZATION_CATALOG.britons,
    ),
    false,
    "Two Mills do not satisfy a requirement for two different building types.",
  );

  const oneCastle = new Map<BuildingId, number>([["castle", 1]]);
  assert.equal(
    buildingRequirementMet(
      imperialRequirement,
      oneCastle,
      CIVILIZATION_CATALOG.britons,
    ),
    true,
    "One Castle is an alternate route to Imperial Age.",
  );
});

test("the reachability check catches upgraded units ordered before their research prerequisite", () => {
  const project = structuredClone(createPreset("britons", "arabia-1v1"));
  const crossbow = project.steps.find(
    (step) => step.kind === "research" && step.research === "ri-crossbow",
  );
  const arbalest = project.steps.find(
    (step) => step.kind === "research" && step.research === "ri-arbalest",
  );
  assert.ok(crossbow);
  assert.ok(arbalest);
  assert.ok(
    RESEARCH_METADATA["ri-arbalest"].prerequisiteResearch.includes("ri-crossbow"),
    "The pinned catalog must describe the Arbalest-to-Crossbow upgrade dependency.",
  );
  project.steps = project.steps.filter(
    (step) => step !== crossbow && step !== arbalest,
  );
  const imperialIndex = project.steps.findIndex(
    (step) => step.kind === "research" && step.research === "imperial-age",
  );
  project.steps.splice(imperialIndex + 1, 0, arbalest, crossbow);

  assert.ok(
    analyzeReachability(project).some(
      (issue) =>
        issue.stepId === arbalest.id && issue.code === "research-prerequisite",
    ),
    "Arbalest must require an earlier Crossbow research step.",
  );
});

test("Armenian Feudal upgrades use civilization-specific research ages", () => {
  assert.equal(RESEARCH_METADATA["ri-long-swordsman"].minAge, "castle");
  assert.equal(researchMinAgeForCivilization("armenians", "ri-long-swordsman"), "feudal");
  assert.equal(RESEARCH_METADATA["ri-pikeman"].minAge, "castle");
  assert.equal(researchMinAgeForCivilization("armenians", "ri-pikeman"), "feudal");
  assert.deepEqual(
    analyzeReachability(createPreset("armenians", "arabia-1v1")),
    [],
    "The Armenian preset's Feudal Long Swordsman and Pikeman upgrades are valid with the pinned civ overrides.",
  );
});

test("Inca preset uses the current Kamayuk signature instead of a legacy Eagle Warrior fallback", () => {
  const profile = CIVILIZATION_CATALOG.incas;
  const project = createPreset("incas", "arabia-1v1");
  const trained = project.steps.flatMap((step) =>
    step.enabled && step.kind === "train" ? [step.unit] : [],
  );

  assert.equal(profile.uniqueUnit, "kamayuk-line");
  assert.equal(STRATEGY_PROFILES.incas.primaryArmy, "kamayuk-line");
  assert.ok(trained.includes(STRATEGY_PROFILES.incas.primaryArmy));
  assert.ok(!profile.units.includes("eagle-warrior-line"));
  assert.ok(!trained.includes("eagle-warrior-line"));
});
