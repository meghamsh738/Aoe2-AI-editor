import {
  AGE_ORDER,
  BUILDINGS,
  CIVILIZATIONS,
  RESEARCH,
  UNITS,
  type AgeKey,
  type BuildingId,
  type Civilization,
  type ResearchId,
  type Resource,
  type ResponseKind,
  type UnitId,
} from "./model";
import { PINNED_CIVILIZATION_SOURCE } from "./civilizationSource";

export const CATALOG_VERSION = "aoe2de-188329-56-standard-civs";
export const CATALOG_STATUS = "native-DE-validation-pending" as const;
export const CATALOG_PROVENANCE = {
  commands: "https://airef.github.io/commands/commands-details.html",
  gameData:
    "https://github.com/SiegeEngineers/aoe2techtree/blob/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/data.json",
  gameDataRevision: "e56728e76b7d08301fba7b18d5f16bc8554c109a",
  gameBuild: "Update 188329",
  gameDataSha256: "e21b3d22d5101257a62fc6298377314852f929c12b0c997a9e986919658fd460",
  installedUnitLinesSha256:
    "1d124ba1b66a2ee7b79472a03bdd38285afd1e1a0503a82691aacaa4d1cc6e53",
  installedCivilizationsSha256:
    "04e19a8d86262cf94195b3ebd47f4e1cd0bed24d4e95231d973b478376a05226",
  nativeStatus: "UNVERIFIED" as const,
};

export type UnitRole = "worker" | "ranged" | "cavalry" | "infantry" | "siege";
export type Cost = Record<Resource, number>;
export type MinimumBuildingRequirement = {
  count: number;
  candidates: BuildingId[];
  alternatives?: Array<{ count: number; candidates: BuildingId[] }>;
};
type SourceUnit = {
  label: string;
  role: UnitRole;
  nativeToken: string;
  lineToken: string;
  enemyNativeToken?: string;
  lineId: number;
  sourceUnitIds: number[];
  minAge: AgeKey;
  populationCost: number;
  cost: Record<string, number>;
  productionBuildings: BuildingId[];
  prerequisiteBuildingGroups: BuildingId[][];
  prerequisiteResearch: ResearchId[];
  upgradeResearch: ResearchId[];
};
type SourceBuilding = {
  label: string;
  nativeToken: string;
  sourceId: number;
  minAge: AgeKey;
  cost: Record<string, number>;
  prerequisiteBuildingGroups: BuildingId[][];
};
type SourceResearch = {
  label: string;
  nativeToken: string;
  sourceId: number | null;
  minAge: AgeKey;
  cost: Record<string, number>;
  productionBuildings: BuildingId[];
  prerequisiteBuildingGroups: BuildingId[][];
  prerequisiteResearch: ResearchId[];
  unitSourceId?: number;
  minimumBuildingsFrom?: MinimumBuildingRequirement;
};
type SourceCivilization = {
  label: string;
  uniqueUnitId: number;
  eliteUniqueUnitId: number;
  uniqueUnitLineId: number;
  uniqueUnit: UnitId;
  uniqueUnitLabel: string;
  uniqueUnitNativeToken: string;
  uniqueUnitProducerId: number;
  uniqueUnitMinAge: number;
  uniqueUnitCost: Record<string, number>;
  uniqueUnitTrainTime: number;
  uniqueTechIds: number[];
  uniqueTechs: Array<{ id: number; label: string; cost: Record<string, number>; age: number }>;
  uniqueUnitUpgradeId: number;
  uniqueUnitUpgradeCost: Record<string, number>;
  uniqueUnitProducerIds?: number[];
  sourceUnits: number[];
  sourceBuildings: number[];
  sourceTechnologies: number[];
  unitProductionBuildings: Partial<Record<UnitId, BuildingId[]>>;
  unitMinAge: Partial<Record<UnitId, AgeKey>>;
  researchAgeOverrides: Partial<Record<ResearchId, AgeKey>>;
  requiresHouses: boolean;
  foodProductionBuilding: BuildingId;
  resourceDropoffBuildings: Record<Resource, BuildingId[]>;
};
type SourceData = {
  civilizations: Record<Civilization, SourceCivilization>;
  researchSourceIds: Partial<Record<ResearchId, number>>;
  entities: {
    units: Record<UnitId, SourceUnit>;
    buildings: Record<BuildingId, SourceBuilding>;
    research: Record<ResearchId, SourceResearch>;
  };
};
const source = PINNED_CIVILIZATION_SOURCE as unknown as SourceData;

function normalizeCost(sourceCost: Record<string, number>): Cost {
  return {
    food: sourceCost.Food ?? sourceCost.food ?? 0,
    wood: sourceCost.Wood ?? sourceCost.wood ?? 0,
    gold: sourceCost.Gold ?? sourceCost.gold ?? 0,
    stone: sourceCost.Stone ?? sourceCost.stone ?? 0,
  };
}

export const UNIT_METADATA: Record<
  UnitId,
  SourceUnit & { cost: Cost; prerequisiteBuildingGroups: BuildingId[][] }
> = Object.fromEntries(
  UNITS.map((unit) => {
    const metadata = source.entities.units[unit];
    return [unit, { ...metadata, cost: normalizeCost(metadata.cost) }];
  }),
) as Record<UnitId, SourceUnit & { cost: Cost }>;

export const UNIT_LINE_MEMBERS: Record<UnitId, UnitId[]> = Object.fromEntries(
  UNITS.map((unit) => [
    unit,
    UNITS.filter((member) => UNIT_METADATA[member].lineId === UNIT_METADATA[unit].lineId),
  ]),
) as Record<UnitId, UnitId[]>;

export const BUILDING_METADATA: Record<
  BuildingId,
  SourceBuilding & { cost: Cost }
> = Object.fromEntries(
  BUILDINGS.map((building) => {
    const metadata = source.entities.buildings[building];
    return [building, { ...metadata, cost: normalizeCost(metadata.cost) }];
  }),
) as Record<BuildingId, SourceBuilding & { cost: Cost }>;

export const RESEARCH_METADATA: Record<
  ResearchId,
  SourceResearch & { cost: Cost }
> = Object.fromEntries(
  RESEARCH.map((research) => {
    const metadata = source.entities.research[research];
    return [research, { ...metadata, cost: normalizeCost(metadata.cost) }];
  }),
) as Record<ResearchId, SourceResearch & { cost: Cost }>;

const BUILDING_SOURCE_IDS = Object.fromEntries(
  Object.entries(BUILDING_METADATA).map(([id, metadata]) => [id, metadata.sourceId]),
) as Record<BuildingId, number>;
const SOURCE_BUILDINGS = Object.fromEntries(
  Object.entries(BUILDING_SOURCE_IDS).map(([id, sourceId]) => [sourceId, id]),
) as Record<number, BuildingId>;
function filterRequirement(
  requirement: MinimumBuildingRequirement,
  buildings: BuildingId[],
): MinimumBuildingRequirement {
  return {
    count: requirement.count,
    candidates: requirement.candidates.filter((building) => buildings.includes(building)),
    ...(requirement.alternatives
      ? {
          alternatives: requirement.alternatives.map((alternative) => ({
            count: alternative.count,
            candidates: alternative.candidates.filter((building) => buildings.includes(building)),
          })),
        }
      : {}),
  };
}

export interface CivilizationCatalogEntry {
  label: string;
  units: UnitId[];
  buildings: BuildingId[];
  research: ResearchId[];
  uniqueUnit: UnitId;
  uniqueUnitLabel: string;
  uniqueUnitRole: Exclude<UnitRole, "worker">;
  uniqueUnitProductionBuildings: BuildingId[];
  uniqueUnitBuilding: BuildingId;
  uniqueUnitId: number;
  eliteUniqueUnitId: number;
  uniqueUnitUpgradeId: number;
  uniqueUnitNativeToken: string;
  uniqueUnitUpgradeToken: string;
  uniqueUnitEnemyToken: string;
  uniqueTechResearch: ResearchId;
  secondUniqueTechResearch: ResearchId;
  uniqueTechIds: number[];
  uniqueTechs: SourceCivilization["uniqueTechs"];
  uniqueUnitCost: Cost;
  uniqueUnitUpgradeCost: Cost;
  uniqueUnitMinAge: AgeKey;
  requiresHouses: boolean;
  foodProductionBuilding: BuildingId;
  resourceDropoffBuildings: Record<Resource, BuildingId[]>;
  ageUpRequirements: Partial<Record<ResearchId, MinimumBuildingRequirement>>;
  unitProductionBuildings: Partial<Record<UnitId, BuildingId[]>>;
  unitMinAge: Partial<Record<UnitId, AgeKey>>;
  researchAgeOverrides: Partial<Record<ResearchId, AgeKey>>;
}

export const CIVILIZATION_CATALOG: Record<Civilization, CivilizationCatalogEntry> =
  Object.fromEntries(
    CIVILIZATIONS.map((civilization) => {
      const civSource = source.civilizations[civilization];
      const buildings = BUILDINGS.filter((building) =>
        civSource.sourceBuildings.includes(BUILDING_SOURCE_IDS[building]),
      );
      const units = UNITS.filter((unit) =>
        (civSource.unitProductionBuildings[unit] ?? []).length > 0,
      );
      const research = RESEARCH.filter((item) => {
        if (item === "my-unique-research" || item === "my-second-unique-research" || item === "my-unique-unit-upgrade")
          return true;
        const unitSourceId = RESEARCH_METADATA[item].unitSourceId;
        if (unitSourceId !== undefined) return civSource.sourceUnits.includes(unitSourceId);
        const sourceId = source.researchSourceIds[item];
        return sourceId !== undefined && civSource.sourceTechnologies.includes(sourceId);
      });
      const uniqueUnit = civSource.uniqueUnit;
      const uniqueUnitProductionBuildings = civSource.unitProductionBuildings[uniqueUnit] ?? [];
      const uniqueUnitBuilding = uniqueUnitProductionBuildings[0] ?? SOURCE_BUILDINGS[civSource.uniqueUnitProducerId];
      const ageUpRequirements: Partial<Record<ResearchId, MinimumBuildingRequirement>> = {};
      for (const researchId of ["feudal-age", "castle-age", "imperial-age"] as const) {
        const requirement = RESEARCH_METADATA[researchId].minimumBuildingsFrom;
        if (requirement) {
          ageUpRequirements[researchId] = civilization === "khmer"
            ? { count: 0, candidates: [] }
            : filterRequirement(requirement, buildings);
        }
      }
      return [
        civilization,
        {
          label: civSource.label,
          units,
          buildings,
          research,
          uniqueUnit,
          uniqueUnitLabel: civSource.uniqueUnitLabel,
          uniqueUnitRole: UNIT_METADATA[uniqueUnit].role as Exclude<UnitRole, "worker">,
          uniqueUnitProductionBuildings,
          uniqueUnitBuilding,
          uniqueUnitId: civSource.uniqueUnitId,
          eliteUniqueUnitId: civSource.eliteUniqueUnitId,
          uniqueUnitUpgradeId: civSource.uniqueUnitUpgradeId,
          uniqueUnitNativeToken: civSource.uniqueUnitNativeToken,
          uniqueUnitUpgradeToken: "my-unique-unit-upgrade",
          uniqueUnitEnemyToken: String(civSource.uniqueUnitId),
          uniqueTechResearch: "my-unique-research",
          secondUniqueTechResearch: "my-second-unique-research",
          uniqueTechIds: civSource.uniqueTechIds,
          uniqueTechs: civSource.uniqueTechs,
          uniqueUnitCost: normalizeCost(civSource.uniqueUnitCost),
          uniqueUnitUpgradeCost: normalizeCost(civSource.uniqueUnitUpgradeCost),
          uniqueUnitMinAge: { 1: "dark", 2: "feudal", 3: "castle", 4: "imperial" }[civSource.uniqueUnitMinAge] as AgeKey,
          requiresHouses: civSource.requiresHouses,
          foodProductionBuilding: civSource.foodProductionBuilding,
          resourceDropoffBuildings: Object.fromEntries(
            Object.entries(civSource.resourceDropoffBuildings).map(([resource, choices]) => [
              resource,
              choices.filter((building) => buildings.includes(building)),
            ]),
          ) as Record<Resource, BuildingId[]>,
          ageUpRequirements,
          unitProductionBuildings: civSource.unitProductionBuildings,
          unitMinAge: civSource.unitMinAge,
          researchAgeOverrides: civSource.researchAgeOverrides,
        },
      ];
    }),
  ) as Record<Civilization, CivilizationCatalogEntry>;

export const UNIT_PRODUCTION_BUILDINGS: Partial<
  Record<UnitId, readonly BuildingId[]>
> = Object.fromEntries(
  UNITS.map((unit) => [unit, UNIT_METADATA[unit].productionBuildings]),
);

export function supportsUnit(civilization: Civilization, unit: UnitId): boolean {
  return CIVILIZATION_CATALOG[civilization].units.includes(unit);
}

export function supportsBuilding(civilization: Civilization, building: BuildingId): boolean {
  return CIVILIZATION_CATALOG[civilization].buildings.includes(building);
}

export function supportsResearch(civilization: Civilization, research: ResearchId): boolean {
  return CIVILIZATION_CATALOG[civilization].research.includes(research);
}

/** Use the civilization's actual production site when a unique building replaces a standard producer. */
export function productionBuildingsForUnit(civilization: Civilization, unit: UnitId): BuildingId[] {
  return [
    ...(CIVILIZATION_CATALOG[civilization].unitProductionBuildings[unit] ??
      UNIT_METADATA[unit].productionBuildings),
  ];
}

export function unitMinAgeForCivilization(civilization: Civilization, unit: UnitId): AgeKey {
  return CIVILIZATION_CATALOG[civilization].unitMinAge[unit] ?? UNIT_METADATA[unit].minAge;
}

export function researchMinAgeForCivilization(civilization: Civilization, research: ResearchId): AgeKey {
  return CIVILIZATION_CATALOG[civilization].researchAgeOverrides[research] ?? RESEARCH_METADATA[research].minAge;
}

export const RESPONSE_NATIVE_SUPPORT: Record<
  ResponseKind,
  {
    supported: boolean;
    fact: string | null;
    explanation: string;
  }
> = {
  "housing-shortage": {
    supported: true,
    fact: "housing-headroom",
    explanation: "Uses the native housing-headroom fact.",
  },
  "builder-lost": {
    supported: true,
    fact: "progress-deadline",
    explanation:
      "Infers a lost builder when an active construction outcome has neither completed nor remained queued by its retry deadline.",
  },
  "foundation-lost": {
    supported: true,
    fact: "progress-deadline",
    explanation:
      "Infers a lost foundation from an active build outcome that falls below its completed/pending target.",
  },
  "resource-depleted": {
    supported: true,
    fact: "up-gaia-type-count",
    explanation:
      "Uses the native count of sighted resources that still exist; this is not omniscient.",
  },
  "resource-threatened": {
    supported: false,
    fact: null,
    explanation:
      "The native command set has no observation that reliably connects an attack to a particular resource location.",
  },
  raid: {
    supported: true,
    fact: "town-under-attack",
    explanation: "Uses the native town-under-attack event.",
  },
  "forward-defense": {
    supported: true,
    fact: "enemy-buildings-in-town",
    explanation:
      "Uses sighted enemy buildings inside the configured town radius.",
  },
  "placement-blocked": {
    supported: true,
    fact: "up-pending-placement",
    explanation: "Uses the native pending-placement fact.",
  },
  "counter-army": {
    supported: true,
    fact: "up-unit-type-in-town",
    explanation: "Uses targetable, sighted enemy units in town.",
  },
  "development-stalled": {
    supported: true,
    fact: "progress-deadline",
    explanation:
      "Uses compiler-owned outcome state and game-time deadlines after ordered placement retries are exhausted.",
  },
};

export const NATIVE_CAPABILITIES = {
  placement: ["place-normal", "place-forward", "place-control"] as const,
  targetActions: [
    "action-default",
    "action-move",
    "action-patrol",
    "action-guard",
    "action-follow",
    "action-stop",
    "action-ground",
    "action-garrison",
    "action-delete",
    "action-gather",
    "action-none",
  ] as const,
  formations: [
    "formation-line",
    "formation-box",
    "formation-stagger",
    "formation-flank",
  ] as const,
  stances: [
    "stance-aggressive",
    "stance-defensive",
    "stance-stand-ground",
    "stance-no-attack",
  ] as const,
  observations: ["observed", "remembered"] as const,
} as const;

export function ageCondition(
  age: AgeKey,
  phaseGoals: Record<AgeKey, number>,
): string[] {
  switch (age) {
    case "dark":
      return ["(current-age == dark-age)"];
    case "feudal":
      return ["(current-age >= feudal-age)"];
    case "castle":
      return ["(current-age >= castle-age)"];
    case "imperial":
      return ["(current-age == imperial-age)"];
    case "postImperial":
      return [
        "(current-age == imperial-age)",
        `(goal ${phaseGoals.postImperial} 1)`,
      ];
  }
}

export function phaseAgeName(age: AgeKey): string {
  return age === "postImperial" ? "post-imperial" : `${age}-age`;
}
