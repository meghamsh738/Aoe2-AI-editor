import {
  adaptiveProjectSchema,
  type AgeKey,
  type AdaptiveProject,
  type BuildingId,
  type Civilization,
  type MapStyle,
  type Phase,
  type PlacementPolicy,
  type ResearchId,
  type ResponseRule,
  type StrategyStep,
  type UnitId,
} from "./model";
import {
  CIVILIZATION_CATALOG,
  BUILDING_METADATA,
  RESEARCH_METADATA,
  UNIT_METADATA,
  researchMinAgeForCivilization,
  supportsBuilding,
  supportsResearch,
  supportsUnit,
  productionBuildingsForUnit,
  unitMinAgeForCivilization,
} from "./catalog";
import { applyMapProfile } from "./mapProfiles";
import {
  getStrategyArmyPlan,
  getStrategyProfile,
  type OpeningStyle,
} from "./strategyProfiles";
import { MAP_PROFILES } from "./mapProfiles";

const phase = (
  villagers: number,
  food: number,
  wood: number,
  gold: number,
  stone: number,
  milestone?: string,
): Phase => ({
  villagers,
  resources: { food, wood, gold, stone },
  ...(milestone ? { milestone } : {}),
});

const placement = (value: PlacementPolicy): PlacementPolicy => value;

const commonPlacements = (): PlacementPolicy[] => [
  placement({
    id: "home-housing",
    label: "Protect housing near the town center",
    building: "house",
    anchor: "home-town-center",
    direction: "around",
    distance: 0,
    spacing: 0,
    strict: false,
    observedOnly: false,
    fallback: [
      {
        anchor: "home-town-center",
        direction: "around",
        distance: 0,
        spacing: 0,
      },
      { anchor: "production", direction: "around", distance: 0, spacing: 0 },
    ],
  }),
  placement({
    id: "wood-camp",
    label: "Keep the first lumber camp close to home",
    building: "lumber-camp",
    anchor: "home-town-center",
    direction: "around",
    distance: 0,
    spacing: 0,
    strict: false,
    observedOnly: false,
    fallback: [
      {
        anchor: "home-town-center",
        direction: "around",
        distance: 0,
        spacing: 0,
      },
      { anchor: "production", direction: "around", distance: 0, spacing: 0 },
    ],
  }),
  placement({
    id: "forward-range",
    label: "Place a pressure range toward the discovered enemy",
    building: "archery-range",
    anchor: "forward-pressure",
    direction: "toward-enemy",
    distance: 8,
    spacing: 0,
    strict: false,
    observedOnly: true,
    fallback: [
      { anchor: "production", direction: "around", distance: 0, spacing: 0 },
      {
        anchor: "home-town-center",
        direction: "around",
        distance: 0,
        spacing: 0,
      },
    ],
  }),
  placement({
    id: "defensive-tower",
    label: "Protect the threatened town edge",
    building: "watch-tower",
    anchor: "home-town-center",
    direction: "toward-enemy",
    distance: 10,
    spacing: 0,
    strict: false,
    observedOnly: true,
    fallback: [
      {
        anchor: "home-town-center",
        direction: "around",
        distance: 0,
        spacing: 0,
      },
      { anchor: "production", direction: "around", distance: 0, spacing: 0 },
    ],
  }),
  placement({
    id: "castle-defense",
    label: "Put the castle between home and the pressure",
    building: "castle",
    anchor: "home-town-center",
    direction: "toward-enemy",
    distance: 12,
    spacing: 0,
    strict: false,
    observedOnly: true,
    fallback: [
      {
        anchor: "home-town-center",
        direction: "around",
        distance: 0,
        spacing: 0,
      },
      { anchor: "production", direction: "around", distance: 0, spacing: 0 },
    ],
  }),
];

const housingResponse = (): ResponseRule => ({
  id: "repair-housing",
  label: "Restore housing before the next queue",
  enabled: true,
  priority: 95,
  trigger: {
    kind: "housing-shortage",
    threshold: 2,
    sustainedSeconds: 5,
    observation: "observed",
  },
  actions: [
    {
      kind: "build",
      building: "house",
      count: 1,
      placementId: "home-housing",
      priority: 100,
    },
  ],
  recovery: { kind: "threshold", threshold: 4 },
  cooldownSeconds: 25,
  limits: {
    maxDurationSeconds: 120,
    maxWorkers: 2,
    emergencySpend: { food: 0, wood: 100, gold: 0, stone: 0 },
    allowPivot: false,
  },
});

const raidResponse = (): ResponseRule => ({
  id: "defend-raid",
  label: "Defend the town when it is attacked",
  enabled: true,
  priority: 100,
  trigger: { kind: "raid", sustainedSeconds: 2, observation: "observed" },
  actions: [
    { kind: "defend", unit: "archer", priority: 100 },
    { kind: "retreat", unit: "archer", priority: 90 },
  ],
  recovery: { kind: "timeout", afterSeconds: 30 },
  cooldownSeconds: 45,
  limits: {
    maxDurationSeconds: 90,
    maxWorkers: 0,
    emergencySpend: { food: 0, wood: 0, gold: 0, stone: 0 },
    allowPivot: false,
  },
});

const forwardResponse = (): ResponseRule => ({
  id: "answer-forward-defense",
  label: "Answer a forward building with defense",
  enabled: true,
  priority: 88,
  trigger: {
    kind: "forward-defense",
    threshold: 1,
    sustainedSeconds: 5,
    observation: "observed",
  },
  actions: [
    {
      kind: "build",
      building: "watch-tower",
      count: 1,
      placementId: "defensive-tower",
      priority: 90,
    },
    { kind: "defend", unit: "spearman-line", priority: 80 },
  ],
  recovery: { kind: "timeout", afterSeconds: 60 },
  cooldownSeconds: 90,
  limits: {
    maxDurationSeconds: 180,
    maxWorkers: 3,
    emergencySpend: { food: 0, wood: 100, gold: 0, stone: 150 },
    allowPivot: false,
  },
});

const placementResponse = (): ResponseRule => ({
  id: "recover-placement",
  label: "Retry a blocked foundation with the next fallback",
  enabled: true,
  priority: 82,
  trigger: {
    kind: "placement-blocked",
    threshold: 1,
    sustainedSeconds: 10,
    observation: "observed",
  },
  actions: [
    { kind: "reset-placement", building: "archery-range", priority: 80 },
  ],
  recovery: { kind: "timeout", afterSeconds: 40 },
  cooldownSeconds: 60,
  limits: {
    maxDurationSeconds: 120,
    maxWorkers: 2,
    emergencySpend: { food: 0, wood: 0, gold: 0, stone: 0 },
    allowPivot: false,
  },
});

const counterResponse = (civ: Civilization): ResponseRule => ({
  id: "answer-counter-unit",
  label:
    civ === "portuguese"
      ? "Protect Organ Guns from cavalry"
      : "Protect the ranged core from cavalry",
  enabled: true,
  priority: 78,
  trigger: {
    kind: "counter-army",
    unit: "knight-line",
    threshold: 2,
    sustainedSeconds: 8,
    observation: "either",
  },
  actions: [
    {
      kind: "train",
      unit: civ === "portuguese" ? "pikeman" : "spearman-line",
      count: 4,
      priority: 85,
    },
    {
      kind: "retreat",
      unit: civ === "portuguese" ? "organ-gun" : "archer",
      priority: 95,
    },
  ],
  recovery: { kind: "timeout", afterSeconds: 60 },
  cooldownSeconds: 90,
  limits: {
    maxDurationSeconds: 180,
    maxWorkers: 4,
    emergencySpend: { food: 200, wood: 120, gold: 0, stone: 0 },
    allowPivot: false,
  },
});

const recoveryResponses = (civilization: Civilization): ResponseRule[] => [
  {
    id: "foundation-lost",
    label: "Rebuild a lost production foundation",
    enabled: false,
    priority: 80,
    trigger: {
      kind: "foundation-lost",
      sustainedSeconds: 5,
      observation: "observed",
    },
    actions: [
      {
        kind: "build",
        building: civilization === "portuguese" ? "castle" : "archery-range",
        count: 1,
        placementId:
          civilization === "portuguese" ? "castle-defense" : "forward-range",
        priority: 80,
      },
    ],
    recovery: { kind: "timeout", afterSeconds: 45 },
    cooldownSeconds: 90,
    limits: {
      maxDurationSeconds: 150,
      maxWorkers: 3,
      emergencySpend:
        civilization === "portuguese"
          ? { food: 0, wood: 0, gold: 0, stone: 650 }
          : { food: 0, wood: 175, gold: 0, stone: 0 },
      allowPivot: false,
    },
  },
  {
    id: "resource-depleted",
    label: "Shift the economy after observed gold depletion",
    enabled: false,
    priority: 68,
    trigger: {
      kind: "resource-depleted",
      resource: "gold",
      threshold: 2,
      sustainedSeconds: 20,
      observation: "observed",
    },
    actions: [
      {
        kind: "allocate",
        resources: { food: 40, wood: 45, gold: 10, stone: 5 },
        priority: 60,
      },
    ],
    recovery: { kind: "timeout", afterSeconds: 90 },
    cooldownSeconds: 180,
    limits: {
      maxDurationSeconds: 180,
      maxWorkers: 0,
      emergencySpend: { food: 0, wood: 0, gold: 0, stone: 0 },
      allowPivot: false,
    },
  },
  {
    id: "builder-lost",
    label: "Reassign construction after inferred builder loss",
    enabled: false,
    priority: 75,
    trigger: {
      kind: "builder-lost",
      sustainedSeconds: 5,
      observation: "observed",
    },
    actions: [
      {
        kind: "allocate",
        resources: { food: 50, wood: 30, gold: 10, stone: 10 },
        priority: 50,
      },
    ],
    recovery: { kind: "timeout", afterSeconds: 30 },
    cooldownSeconds: 60,
    limits: {
      maxDurationSeconds: 90,
      maxWorkers: 2,
      emergencySpend: { food: 0, wood: 0, gold: 0, stone: 0 },
      allowPivot: false,
    },
  },
  {
    id: "resource-threatened",
    label:
      "Protect a threatened resource (use raid response for native export)",
    enabled: false,
    priority: 70,
    trigger: {
      kind: "resource-threatened",
      resource: "gold",
      sustainedSeconds: 8,
      observation: "observed",
    },
    actions: [{ kind: "defend", unit: "spearman-line", priority: 60 }],
    recovery: { kind: "timeout", afterSeconds: 45 },
    cooldownSeconds: 90,
    limits: {
      maxDurationSeconds: 120,
      maxWorkers: 0,
      emergencySpend: { food: 0, wood: 0, gold: 0, stone: 0 },
      allowPivot: false,
    },
  },
  {
    id: "development-stalled",
    label: "Recover a stalled development plan",
    enabled: true,
    priority: 84,
    trigger: {
      kind: "development-stalled",
      sustainedSeconds: 30,
      observation: "either",
    },
    actions: [
      {
        kind: "allocate",
        resources:
          civilization === "portuguese"
            ? { food: 35, wood: 30, gold: 20, stone: 15 }
            : { food: 40, wood: 35, gold: 20, stone: 5 },
        priority: 70,
      },
      {
        kind: "pivot",
        stepIds: [civilization === "portuguese" ? "castle" : "ranges"],
        priority: 60,
      },
    ],
    recovery: { kind: "timeout", afterSeconds: 120 },
    cooldownSeconds: 180,
    limits: {
      maxDurationSeconds: 240,
      maxWorkers: 6,
      emergencySpend: { food: 100, wood: 100, gold: 50, stone: 0 },
      allowPivot: true,
    },
  },
];

const boundedAlternativeResponses = (
  civilization: Civilization,
): ResponseRule[] =>
  civilization === "britons"
    ? [
        {
          id: "briton-skirmisher-support",
          label: "Add skirmishers against observed archers",
          enabled: false,
          priority: 74,
          trigger: {
            kind: "counter-army",
            unit: "archer",
            threshold: 4,
            sustainedSeconds: 10,
            observation: "observed",
          },
          actions: [
            { kind: "train", unit: "skirmisher-line", count: 6, priority: 80 },
          ],
          recovery: { kind: "timeout", afterSeconds: 75 },
          cooldownSeconds: 120,
          limits: {
            maxDurationSeconds: 180,
            maxWorkers: 0,
            emergencySpend: { food: 150, wood: 210, gold: 0, stone: 0 },
            allowPivot: false,
          },
        },
        {
          id: "briton-siege-support",
          label: "Add siege against an observed forward defense",
          enabled: false,
          priority: 72,
          trigger: {
            kind: "forward-defense",
            threshold: 2,
            sustainedSeconds: 12,
            observation: "observed",
          },
          actions: [
            { kind: "train", unit: "mangonel-line", count: 2, priority: 80 },
          ],
          recovery: { kind: "timeout", afterSeconds: 90 },
          cooldownSeconds: 150,
          limits: {
            maxDurationSeconds: 210,
            maxWorkers: 0,
            emergencySpend: { food: 0, wood: 320, gold: 270, stone: 0 },
            allowPivot: false,
          },
        },
      ]
    : [
        {
          id: "castle-unavailable-archer-fallback",
          label:
            "Enable the archer fallback after an inferred castle-production stall",
          enabled: false,
          priority: 76,
          trigger: {
            kind: "foundation-lost",
            sustainedSeconds: 12,
            observation: "observed",
          },
          actions: [
            {
              kind: "pivot",
              stepIds: ["fallback-range", "fallback-archers"],
              priority: 80,
            },
          ],
          recovery: { kind: "timeout", afterSeconds: 120 },
          cooldownSeconds: 180,
          limits: {
            maxDurationSeconds: 240,
            maxWorkers: 4,
            emergencySpend: { food: 0, wood: 175, gold: 0, stone: 0 },
            allowPivot: true,
          },
        },
      ];

const commonMicro = (): AdaptiveProject["micro"] => ({
  ownership: "exclusive" as const,
  globalReactionIntervalSeconds: 4,
  ranged: {
    enabled: true,
    aggression: "balanced" as const,
    targetPriorities: ["ranged", "siege", "buildings"],
    retreatHealthPercent: 25,
    regroupSeconds: 8,
    searchIntervalSeconds: 4,
    groupSize: 20,
    observedOnly: true,
  },
  melee: {
    enabled: false,
    aggression: "balanced" as const,
    targetPriorities: ["ranged", "siege"],
    retreatHealthPercent: 25,
    regroupSeconds: 10,
    searchIntervalSeconds: 5,
    groupSize: 20,
    observedOnly: true,
  },
  siege: {
    enabled: true,
    aggression: "cautious" as const,
    targetPriorities: ["buildings", "siege"],
    retreatHealthPercent: 30,
    regroupSeconds: 12,
    searchIntervalSeconds: 6,
    groupSize: 8,
    observedOnly: true,
  },
  screening: {
    enabled: true,
    aggression: "balanced" as const,
    targetPriorities: ["ranged", "siege"],
    retreatHealthPercent: 30,
    regroupSeconds: 8,
    searchIntervalSeconds: 5,
    groupSize: 12,
    observedOnly: true,
  },
});

const britonSteps = (): StrategyStep[] => [
  {
    id: "lumber-camp",
    label: "Secure the first woodline",
    phase: "dark",
    priority: 95,
    enabled: true,
    kind: "build",
    building: "lumber-camp",
    count: 1,
    placementId: "wood-camp",
  },
  {
    id: "mill",
    label: "Prepare food income",
    phase: "dark",
    priority: 90,
    enabled: true,
    kind: "build",
    building: "mill",
    count: 1,
  },
  {
    id: "loom",
    label: "Research Loom",
    phase: "dark",
    priority: 80,
    enabled: true,
    kind: "research",
    research: "loom",
  },
  {
    id: "feudal-age",
    label: "Reach Feudal Age",
    phase: "dark",
    priority: 100,
    enabled: true,
    kind: "research",
    research: "feudal-age",
  },
  {
    id: "barracks",
    label: "Open the barracks",
    phase: "feudal",
    priority: 92,
    enabled: true,
    kind: "build",
    building: "barracks",
    count: 1,
  },
  {
    id: "ranges",
    label: "Add ranged production",
    phase: "feudal",
    priority: 95,
    enabled: true,
    kind: "build",
    building: "archery-range",
    count: 2,
    placementId: "forward-range",
  },
  {
    id: "feudal-archers",
    label: "Build the first ranged force",
    phase: "feudal",
    priority: 90,
    enabled: true,
    kind: "train",
    unit: "archer",
    count: 12,
    productionBuilding: "archery-range",
  },
  {
    id: "feudal-blacksmith",
    label: "Open ranged upgrades",
    phase: "feudal",
    priority: 84,
    enabled: true,
    kind: "build",
    building: "blacksmith",
    count: 1,
  },
  {
    id: "feudal-fletching",
    label: "Research Fletching",
    phase: "feudal",
    priority: 83,
    enabled: true,
    kind: "research",
    research: "ri-fletching",
  },
  {
    id: "castle-age",
    label: "Reach Castle Age",
    phase: "feudal",
    priority: 78,
    enabled: true,
    kind: "research",
    research: "castle-age",
  },
  {
    id: "castle-crossbows",
    label: "Upgrade the ranged core",
    phase: "castle",
    priority: 88,
    enabled: true,
    kind: "research",
    research: "ri-crossbow",
  },
  {
    id: "castle-bodkin",
    label: "Research Bodkin Arrow",
    phase: "castle",
    priority: 84,
    enabled: true,
    kind: "research",
    research: "ri-bodkin-arrow",
  },
  {
    id: "castle-town-center",
    label: "Expand to a second town center",
    phase: "castle",
    priority: 82,
    enabled: true,
    kind: "build",
    building: "town-center",
    count: 2,
  },
  {
    id: "castle-army",
    label: "Grow the Castle Age ranged army",
    phase: "castle",
    priority: 90,
    enabled: true,
    kind: "train",
    unit: "crossbowman",
    count: 30,
    productionBuilding: "archery-range",
  },
  {
    id: "castle-university",
    label: "Open Imperial support technologies",
    phase: "castle",
    priority: 78,
    enabled: true,
    kind: "build",
    building: "university",
    count: 1,
  },
  {
    id: "castle-siege-workshop",
    label: "Open siege production and the second Imperial prerequisite",
    phase: "castle",
    priority: 76,
    enabled: true,
    kind: "build",
    building: "siege-workshop",
    count: 1,
  },
  {
    id: "imperial-age",
    label: "Reach Imperial Age",
    phase: "castle",
    priority: 72,
    enabled: true,
    kind: "research",
    research: "imperial-age",
  },
  {
    id: "imperial-bracer",
    label: "Finish the ranged technology line",
    phase: "imperial",
    priority: 82,
    enabled: true,
    kind: "research",
    research: "ri-bracer",
  },
  {
    id: "imperial-arbalest",
    label: "Upgrade the army to Arbalest",
    phase: "imperial",
    priority: 88,
    enabled: true,
    kind: "research",
    research: "ri-arbalest",
  },
  {
    id: "imperial-army",
    label: "Replace losses and maintain the army",
    phase: "imperial",
    priority: 95,
    enabled: true,
    kind: "train",
    unit: "arbalest",
    count: 50,
    productionBuilding: "archery-range",
  },
  {
    id: "imperial-castle",
    label: "Add a castle for siege support",
    phase: "imperial",
    priority: 70,
    enabled: true,
    kind: "build",
    building: "castle",
    count: 1,
    placementId: "castle-defense",
  },
  {
    id: "post-imperial",
    label: "Enter post-Imperial sustain phase",
    phase: "postImperial",
    priority: 50,
    enabled: true,
    kind: "milestone",
    milestone: "post-imperial-sustain",
  },
  {
    id: "post-arbalests",
    label: "Maintain the Arbalest core during post-Imperial",
    phase: "postImperial",
    priority: 90,
    enabled: true,
    kind: "train",
    unit: "arbalest",
    count: 50,
    productionBuilding: "archery-range",
  },
  {
    id: "post-siege",
    label: "Add Trebuchet siege support",
    phase: "postImperial",
    priority: 65,
    enabled: true,
    kind: "train",
    unit: "trebuchet",
    count: 4,
    productionBuilding: "castle",
  },
];

const portugueseSteps = (): StrategyStep[] => [
  {
    id: "lumber-camp",
    label: "Secure the first woodline",
    phase: "dark",
    priority: 95,
    enabled: true,
    kind: "build",
    building: "lumber-camp",
    count: 1,
    placementId: "wood-camp",
  },
  {
    id: "mill",
    label: "Prepare food income",
    phase: "dark",
    priority: 90,
    enabled: true,
    kind: "build",
    building: "mill",
    count: 1,
  },
  {
    id: "loom",
    label: "Research Loom",
    phase: "dark",
    priority: 82,
    enabled: true,
    kind: "research",
    research: "loom",
  },
  {
    id: "feudal-age",
    label: "Reach Feudal Age",
    phase: "dark",
    priority: 100,
    enabled: true,
    kind: "research",
    research: "feudal-age",
  },
  {
    id: "portuguese-barracks",
    label: "Build the Barracks required for the Blacksmith",
    phase: "feudal",
    priority: 97,
    enabled: true,
    kind: "build",
    building: "barracks",
    count: 1,
  },
  {
    id: "market",
    label: "Open the fast-Castle market",
    phase: "feudal",
    priority: 96,
    enabled: true,
    kind: "build",
    building: "market",
    count: 1,
  },
  {
    id: "blacksmith",
    label: "Open the fast-Castle blacksmith",
    phase: "feudal",
    priority: 94,
    enabled: true,
    kind: "build",
    building: "blacksmith",
    count: 1,
  },
  {
    id: "castle-age",
    label: "Reach Castle Age quickly",
    phase: "feudal",
    priority: 100,
    enabled: true,
    kind: "research",
    research: "castle-age",
  },
  {
    id: "castle",
    label: "Secure the Organ Gun production castle",
    phase: "castle",
    priority: 98,
    enabled: true,
    kind: "build",
    building: "castle",
    count: 1,
    placementId: "castle-defense",
  },
  {
    id: "organ-guns",
    label: "Build the Organ Gun core",
    phase: "castle",
    priority: 98,
    enabled: true,
    kind: "train",
    unit: "organ-gun",
    count: 12,
    productionBuilding: "castle",
  },
  {
    id: "castle-barracks",
    label: "Add support production",
    phase: "castle",
    priority: 82,
    enabled: true,
    kind: "build",
    building: "barracks",
    count: 1,
  },
  {
    id: "castle-pikeman",
    label: "Upgrade spear support",
    phase: "castle",
    priority: 80,
    enabled: true,
    kind: "research",
    research: "ri-pikeman",
  },
  {
    id: "castle-support",
    label: "Add pike support",
    phase: "castle",
    priority: 78,
    enabled: true,
    kind: "train",
    unit: "pikeman",
    count: 8,
    productionBuilding: "barracks",
  },
  {
    id: "imperial-university",
    label: "Build the University before Imperial Age",
    phase: "castle",
    priority: 91,
    enabled: true,
    kind: "build",
    building: "university",
    count: 1,
  },
  {
    id: "castle-siege-workshop",
    label: "Build the Siege Workshop before Imperial Age",
    phase: "castle",
    priority: 90,
    enabled: true,
    kind: "build",
    building: "siege-workshop",
    count: 1,
  },
  {
    id: "imperial-age",
    label: "Reach Imperial Age",
    phase: "castle",
    priority: 75,
    enabled: true,
    kind: "research",
    research: "imperial-age",
  },
  {
    id: "imperial-chemistry",
    label: "Improve gunpowder damage",
    phase: "imperial",
    priority: 88,
    enabled: true,
    kind: "research",
    research: "ri-chemistry",
  },
  {
    id: "imperial-guns",
    label: "Maintain the Organ Gun army",
    phase: "imperial",
    priority: 96,
    enabled: true,
    kind: "train",
    unit: "organ-gun",
    count: 35,
    productionBuilding: "castle",
  },
  {
    id: "fallback-range",
    label: "Optional archer fallback range",
    phase: "castle",
    priority: 55,
    enabled: false,
    kind: "build",
    building: "archery-range",
    count: 1,
    placementId: "forward-range",
  },
  {
    id: "fallback-archers",
    label:
      "Optional archer fallback force while castle production is unavailable",
    phase: "castle",
    priority: 54,
    enabled: false,
    kind: "train",
    unit: "archer",
    count: 16,
    productionBuilding: "archery-range",
    whileBuildingMissing: "castle",
  },
  {
    id: "post-imperial",
    label: "Enter post-Imperial sustain phase",
    phase: "postImperial",
    priority: 50,
    enabled: true,
    kind: "milestone",
    milestone: "post-imperial-sustain",
  },
  {
    id: "post-organ-guns",
    label: "Maintain the Organ Gun core during post-Imperial",
    phase: "postImperial",
    priority: 90,
    enabled: true,
    kind: "train",
    unit: "organ-gun",
    count: 50,
    productionBuilding: "castle",
  },
  {
    id: "post-trebuchets",
    label: "Support the guns with Trebuchets",
    phase: "postImperial",
    priority: 65,
    enabled: true,
    kind: "train",
    unit: "trebuchet",
    count: 4,
    productionBuilding: "castle",
  },
];

const responseSet = (civilization: Civilization): ResponseRule[] => [
  housingResponse(),
  raidResponse(),
  forwardResponse(),
  placementResponse(),
  counterResponse(civilization),
  ...recoveryResponses(civilization),
  ...boundedAlternativeResponses(civilization),
];

function createLegacyPreset(civilization: Civilization): AdaptiveProject {
  const isBritons = civilization === "britons";
  const value: AdaptiveProject = {
    schemaVersion: 2,
    name: isBritons ? "Greenwood Adaptive Archers" : "Portuguese Castle Guns",
    civilization,
    scenario: {
      mapStyle: "arabia-1v1",
      playerCount: 2,
      resources: "standard",
      startingAge: "dark",
      populationLimit: 200,
    },
    phases: isBritons
      ? {
          dark: phase(22, 60, 40, 0, 0),
          feudal: phase(40, 40, 40, 20, 0),
          castle: phase(60, 35, 35, 25, 5),
          imperial: phase(90, 30, 35, 25, 10),
          postImperial: phase(120, 25, 35, 25, 15, "post-imperial-sustain"),
        }
      : {
          dark: phase(21, 50, 40, 10, 0),
          feudal: phase(36, 40, 25, 20, 15),
          castle: phase(58, 25, 25, 20, 30),
          imperial: phase(88, 25, 30, 25, 20),
          postImperial: phase(120, 25, 35, 25, 15, "post-imperial-sustain"),
        },
    steps: isBritons ? britonSteps() : portugueseSteps(),
    responses: responseSet(civilization),
    placements: commonPlacements(),
    micro: signatureMicro(civilization, getStrategyProfile(civilization).primaryArmy, getStrategyProfile(civilization).supportArmy),
    limits: {
      allowPivots: true,
      allowEmergencySpend: true,
      maxEmergencySpend: { food: 300, wood: 300, gold: 200, stone: 200 },
      maxConcurrentResponses: 2,
      minimumResponseSeconds: 10,
      strictPlacement: false,
    },
  };
  return adaptiveProjectSchema.parse(value);
}

function resourceAllocation(
  style: OpeningStyle,
  phaseName: "dark" | "feudal" | "castle" | "imperial" | "postImperial",
): { food: number; wood: number; gold: number; stone: number } {
  const plans: Record<OpeningStyle, Record<"dark" | "feudal" | "castle" | "imperial" | "postImperial", { food: number; wood: number; gold: number; stone: number }>> = {
    "archer-pressure": {
      dark: { food: 55, wood: 45, gold: 0, stone: 0 },
      feudal: { food: 40, wood: 35, gold: 25, stone: 0 },
      castle: { food: 38, wood: 27, gold: 25, stone: 10 },
      imperial: { food: 35, wood: 25, gold: 25, stone: 15 },
      postImperial: { food: 32, wood: 23, gold: 25, stone: 20 },
    },
    "scout-pressure": {
      dark: { food: 60, wood: 40, gold: 0, stone: 0 },
      feudal: { food: 50, wood: 30, gold: 20, stone: 0 },
      castle: { food: 42, wood: 23, gold: 25, stone: 10 },
      imperial: { food: 38, wood: 22, gold: 25, stone: 15 },
      postImperial: { food: 35, wood: 20, gold: 25, stone: 20 },
    },
    "infantry-pressure": {
      dark: { food: 58, wood: 42, gold: 0, stone: 0 },
      feudal: { food: 52, wood: 28, gold: 20, stone: 0 },
      castle: { food: 45, wood: 20, gold: 25, stone: 10 },
      imperial: { food: 40, wood: 20, gold: 25, stone: 15 },
      postImperial: { food: 37, wood: 18, gold: 25, stone: 20 },
    },
    "eagle-pressure": {
      dark: { food: 60, wood: 40, gold: 0, stone: 0 },
      feudal: { food: 48, wood: 32, gold: 20, stone: 0 },
      castle: { food: 42, wood: 18, gold: 30, stone: 10 },
      imperial: { food: 38, wood: 17, gold: 30, stone: 15 },
      postImperial: { food: 35, wood: 15, gold: 30, stone: 20 },
    },
    defensive: {
      dark: { food: 58, wood: 42, gold: 0, stone: 0 },
      feudal: { food: 45, wood: 35, gold: 20, stone: 0 },
      castle: { food: 40, wood: 25, gold: 25, stone: 10 },
      imperial: { food: 35, wood: 25, gold: 25, stone: 15 },
      postImperial: { food: 32, wood: 23, gold: 25, stone: 20 },
    },
    "fast-castle": {
      dark: { food: 65, wood: 35, gold: 0, stone: 0 },
      feudal: { food: 55, wood: 25, gold: 20, stone: 0 },
      castle: { food: 35, wood: 20, gold: 30, stone: 15 },
      imperial: { food: 32, wood: 23, gold: 25, stone: 20 },
      postImperial: { food: 30, wood: 20, gold: 25, stone: 25 },
    },
    "cumans-two-town-centers": {
      dark: { food: 58, wood: 42, gold: 0, stone: 0 },
      feudal: { food: 45, wood: 35, gold: 20, stone: 0 },
      castle: { food: 40, wood: 25, gold: 25, stone: 10 },
      imperial: { food: 35, wood: 25, gold: 25, stone: 15 },
      postImperial: { food: 32, wood: 23, gold: 25, stone: 20 },
    },
  };
  return plans[style][phaseName];
}

function buildStep(
  id: string,
  label: string,
  age: "dark" | "feudal" | "castle" | "imperial" | "postImperial",
  building: BuildingId,
  priority: number,
  count = 1,
  placementId?: string,
): StrategyStep {
  return {
    id,
    label,
    phase: age,
    priority,
    enabled: true,
    kind: "build",
    building,
    count,
    ...(placementId ? { placementId } : {}),
  };
}

function trainStep(
  id: string,
  label: string,
  age: "dark" | "feudal" | "castle" | "imperial" | "postImperial",
  unit: UnitId,
  count: number,
  site: BuildingId,
  priority: number,
): StrategyStep {
  return {
    id,
    label,
    phase: age,
    priority,
    enabled: true,
    kind: "train",
    unit,
    count,
    productionBuilding: site,
  };
}

function researchStep(
  id: string,
  label: string,
  age: "dark" | "feudal" | "castle" | "imperial",
  research: ResearchId,
  priority: number,
): StrategyStep {
  return {
    id,
    label,
    phase: age,
    priority,
    enabled: true,
    kind: "research",
    research,
  };
}

function signaturePlacements(civilization: Civilization): PlacementPolicy[] {
  return commonPlacements().filter((policy) =>
    supportsBuilding(civilization, policy.building) &&
    (policy.id !== "home-housing" || CIVILIZATION_CATALOG[civilization].requiresHouses),
  );
}

function appendResearch(
  steps: StrategyStep[],
  civilization: Civilization,
  research: ResearchId,
  age: "dark" | "feudal" | "castle" | "imperial",
  id: string,
  label: string,
  priority: number,
): void {
  if (!supportsResearch(civilization, research)) return;
  if (steps.some((step) => step.kind === "research" && step.research === research)) return;
  steps.push(researchStep(id, label, age, research, priority));
}

const RESEARCH_AGE_RANK: Record<AgeKey, number> = {
  dark: 0,
  feudal: 1,
  castle: 2,
  imperial: 3,
  postImperial: 3,
};

function appendLineUpgrades(
  steps: StrategyStep[],
  civilization: Civilization,
  units: readonly UnitId[],
  age: "feudal" | "castle" | "imperial",
  built: Set<BuildingId>,
): void {
  const ordered: ResearchId[] = [];
  const visited = new Set<ResearchId>();
  const visit = (research: ResearchId): void => {
    if (visited.has(research) || research === "my-unique-unit-upgrade" || !supportsResearch(civilization, research)) return;
    visited.add(research);
    for (const prerequisite of RESEARCH_METADATA[research].prerequisiteResearch) {
      visit(prerequisite);
    }
    if (RESEARCH_AGE_RANK[researchMinAgeForCivilization(civilization, research)] <= RESEARCH_AGE_RANK[age]) {
      ordered.push(research);
    }
  };
  for (const unit of units) {
    for (const research of UNIT_METADATA[unit].upgradeResearch) visit(research);
  }

  for (const research of ordered) {
    const researchAge = researchMinAgeForCivilization(civilization, research);
    if (researchAge !== age || steps.some((step) => step.kind === "research" && step.research === research)) continue;
    const metadata = RESEARCH_METADATA[research];
    for (const prerequisite of metadata.prerequisiteResearch) {
      if (!supportsResearch(civilization, prerequisite)) {
        throw new Error("Strategy for " + civilization + " cannot research " + research + " because " + prerequisite + " is unavailable.");
      }
      const prerequisiteAge = researchMinAgeForCivilization(civilization, prerequisite);
      if (RESEARCH_AGE_RANK[prerequisiteAge] > RESEARCH_AGE_RANK[age]) {
        throw new Error("Strategy for " + civilization + " cannot research " + research + " before its later-age prerequisite " + prerequisite + ".");
      }
      if (!steps.some((step) => step.kind === "research" && step.research === prerequisite)) {
        throw new Error("Strategy for " + civilization + " is missing the " + prerequisite + " prerequisite for " + research + ".");
      }
    }

    const buildingGroups = [
      ...metadata.prerequisiteBuildingGroups,
    ];
    const ageRank = RESEARCH_AGE_RANK[age];
    for (const group of buildingGroups) {
      const eligible = group.filter((building) =>
        supportsBuilding(civilization, building) &&
        RESEARCH_AGE_RANK[BUILDING_METADATA[building].minAge] <= ageRank,
      );
      const selected = eligible.find((building) => built.has(building)) ?? eligible[0];
      if (!selected) {
        throw new Error("Strategy for " + civilization + " cannot satisfy a building prerequisite for " + research + ".");
      }
      if (!built.has(selected)) {
        steps.push(buildStep("upgrade-" + research + "-prerequisite-" + selected, "Build " + selected.replaceAll("-", " ") + " for " + RESEARCH_METADATA[research].label, age, selected, 96));
        built.add(selected);
      }
    }

    const producerCandidates = metadata.productionBuildings.filter((building) =>
      supportsBuilding(civilization, building) &&
      RESEARCH_AGE_RANK[BUILDING_METADATA[building].minAge as keyof typeof RESEARCH_AGE_RANK] <= ageRank,
    );
    const producer = producerCandidates.find((building) => built.has(building)) ?? producerCandidates[0];
    if (!producer) {
      throw new Error("Strategy for " + civilization + " has no available research site for " + metadata.label + ".");
    }
    const producerGroups = BUILDING_METADATA[producer].prerequisiteBuildingGroups;
    for (const group of producerGroups) {
      const eligible = group.filter((building) =>
        supportsBuilding(civilization, building) &&
        RESEARCH_AGE_RANK[BUILDING_METADATA[building].minAge] <= ageRank,
      );
      const prerequisite = eligible.find((building) => built.has(building)) ?? eligible[0];
      if (!prerequisite) {
        throw new Error("Strategy for " + civilization + " cannot satisfy the " + producer + " prerequisite for " + research + ".");
      }
      if (!built.has(prerequisite)) {
        steps.push(buildStep("upgrade-" + research + "-producer-prerequisite-" + prerequisite, "Build " + prerequisite.replaceAll("-", " ") + " before " + metadata.label, age, prerequisite, 96));
        built.add(prerequisite);
      }
    }
    if (!built.has(producer)) {
      steps.push(buildStep("upgrade-" + research + "-producer", "Open " + producer.replaceAll("-", " ") + " for " + metadata.label, age, producer, 96));
      built.add(producer);
    }
    appendResearch(steps, civilization, research, age, "line-upgrade-" + research, "Research " + metadata.label, 95);
  }
}

function producerFor(
  civilization: Civilization,
  unit: UnitId,
  latestAge: "feudal" | "castle" | "imperial" = "castle",
): BuildingId {
  if (!supportsUnit(civilization, unit)) {
    throw new Error("Strategy for " + civilization + " selects unavailable unit " + unit + ".");
  }
  const maxAge = { feudal: 1, castle: 2, imperial: 3 }[latestAge];
  const role = UNIT_METADATA[unit].role;
  const preferred: Partial<Record<typeof role, BuildingId[]>> = {
    ranged: ["archery-range", "castle"],
    cavalry: ["stable", "castle"],
    infantry: ["barracks", "castle"],
    siege: ["siege-workshop", "castle"],
  };
  const catalogSites = productionBuildingsForUnit(civilization, unit).filter((building) =>
    supportsBuilding(civilization, building) &&
    ({ dark: 0, feudal: 1, castle: 2, imperial: 3, postImperial: 3 }[BUILDING_METADATA[building].minAge] <= maxAge),
  );
  const sites = [
    ...preferred[role]!.filter((building) => catalogSites.includes(building)),
    ...catalogSites.filter((building) => !preferred[role]!.includes(building) && building !== "monastery"),
    ...catalogSites.filter((building) => building === "monastery"),
  ];
  const site = sites[0];
  if (!site) {
    throw new Error("Strategy for " + civilization + " has no supported production site for " + unit + ".");
  }
  return site;
}

function addProducer(
  steps: StrategyStep[],
  civilization: Civilization,
  unit: UnitId,
  age: "feudal" | "castle" | "imperial",
  built: Set<BuildingId>,
  idPrefix: string,
  priority: number,
): BuildingId {
  const site = producerFor(civilization, unit, age);
  for (const group of [
    ...UNIT_METADATA[unit].prerequisiteBuildingGroups,
    ...BUILDING_METADATA[site].prerequisiteBuildingGroups,
  ]) {
    const prerequisite = group.find((building) => supportsBuilding(civilization, building));
    if (!prerequisite) {
      throw new Error("Strategy for " + civilization + " cannot satisfy a producer prerequisite for " + unit + ".");
    }
    if (!built.has(prerequisite)) {
      steps.push(buildStep(idPrefix + "-prerequisite-" + prerequisite, "Build " + prerequisite.replaceAll("-", " ") + " for " + unit.replaceAll("-", " "), age, prerequisite, priority - 1));
      built.add(prerequisite);
    }
  }
  if (!built.has(site)) {
    const placementId = site === "castle" && signaturePlacements(civilization).some((item) => item.id === "castle-defense")
      ? "castle-defense"
      : undefined;
    steps.push(buildStep(idPrefix + "-producer", "Open " + site.replaceAll("-", " ") + " production for " + unit.replaceAll("-", " "), age, site, priority, 1, placementId));
    built.add(site);
  }
  return site;
}

function ensureAgeBuildings(
  steps: StrategyStep[],
  civilization: Civilization,
  research: ResearchId,
  age: "dark" | "feudal" | "castle",
  built: Set<BuildingId>,
): void {
  const requirement = CIVILIZATION_CATALOG[civilization].ageUpRequirements[research];
  if (!requirement || requirement.count === 0) return;
  const candidates = requirement.candidates.filter((building) => supportsBuilding(civilization, building));
  const selected: BuildingId[] = [];
  for (const building of candidates) {
    if (built.has(building) || !selected.includes(building)) selected.push(building);
    if (selected.length >= requirement.count) break;
  }
  if (selected.length < requirement.count) {
    throw new Error("Strategy for " + civilization + " cannot satisfy the " + research + " building requirement from the reviewed catalog.");
  }
  for (const [index, building] of selected.entries()) {
    if (built.has(building)) continue;
    steps.push(buildStep(research + "-building-" + index, "Build " + building.replaceAll("-", " ") + " for the next age", age, building, 94 - index));
    built.add(building);
  }
}

function ageForUnit(civilization: Civilization, unit: UnitId): "castle" | "imperial" {
  if (unit === "arbalest") return "imperial";
  const age = unitMinAgeForCivilization(civilization, unit);
  return age === "imperial" ? "imperial" : "castle";
}

function addImperialArmyStep(
  steps: StrategyStep[],
  civilization: Civilization,
  unit: UnitId,
  id: string,
  label: string,
  count: number,
  site: BuildingId,
): void {
  if (unit === "arbalest") {
    appendResearch(steps, civilization, "ri-arbalest", "imperial", id + "-arbalest-upgrade", "Research Arbalest", 89);
  }
  if (unit === "pikeman" || unit === "halberdier") {
    appendResearch(steps, civilization, "ri-pikeman", "imperial", id + "-pikeman-upgrade", "Research Pikeman", 86);
  }
  if (CIVILIZATION_CATALOG[civilization].uniqueUnit === unit) {
    appendResearch(steps, civilization, "my-unique-unit-upgrade", "imperial", id + "-elite-upgrade", "Research the elite " + label.toLowerCase() + " upgrade", 83);
  }
  steps.push(trainStep(id + "-imperial", "Maintain " + label + " in Imperial Age", "imperial", unit, count, site, 90));
}

function addPostImperialArmyStep(
  steps: StrategyStep[],
  unit: UnitId,
  id: string,
  label: string,
  count: number,
  site: BuildingId,
): void {
  steps.push(trainStep(id + "-post-imperial", "Replace losses in " + label + " during post-Imperial", "postImperial", unit, count, site, 90));
}

function signatureSteps(civilization: Civilization, mapStyle: MapStyle): StrategyStep[] {
  const profile = getStrategyProfile(civilization, mapStyle);
  const style: OpeningStyle = mapStyle === "arena-1v1" ? "fast-castle" : profile.openingStyle;
  const castleSupportArmy = profile.castleSupportArmy ?? profile.supportArmy;
  const imperialSupportArmy = profile.imperialSupportArmy ?? profile.supportArmy;
  const castleArmyUnits = [profile.primaryArmy, ...castleSupportArmy];
  const imperialArmyUnits = [profile.primaryArmy, ...imperialSupportArmy];
  const armyUnits = [...new Set([...castleArmyUnits, ...imperialArmyUnits])];
  const steps: StrategyStep[] = [];
  const built = new Set<BuildingId>(["town-center"]);
  const addCommonDarkBuilding = (building: BuildingId, label: string, placementId?: string) => {
    if (!supportsBuilding(civilization, building) || built.has(building)) return;
    steps.push(buildStep("dark-" + building, label, "dark", building, 96, 1, placementId));
    built.add(building);
  };
  addCommonDarkBuilding("lumber-camp", "Secure wood income near home", "wood-camp");
  const foodDropoffs = CIVILIZATION_CATALOG[civilization].resourceDropoffBuildings.food
    .filter((building) => building !== "town-center" && building !== "farm")
    .filter((building) => supportsBuilding(civilization, building) && BUILDING_METADATA[building].minAge === "dark");
  const foodBuilding = foodDropoffs.find((building) => building !== "mill")
    ?? foodDropoffs.find((building) => building === "mill");
  if (!foodBuilding) {
    throw new Error("Strategy for " + civilization + " has no reviewed Dark Age food drop-off building.");
  }
  addCommonDarkBuilding(foodBuilding, "Establish the first food drop-off with " + foodBuilding.replaceAll("-", " "), undefined);
  if (civilization === "chinese") {
    appendResearch(steps, civilization, "loom", "dark", "loom", "Research Loom early while protecting the food start", 98);
  } else {
    appendResearch(steps, civilization, "loom", "dark", "loom", "Research Loom", 82);
  }
  ensureAgeBuildings(steps, civilization, "feudal-age", "dark", built);
  appendResearch(steps, civilization, "feudal-age", "dark", "feudal-age", "Reach Feudal Age", 100);

  const openingUnit = profile.openingUnit;
  if (openingUnit) {
    if (!supportsUnit(civilization, openingUnit)) {
      throw new Error("Strategy for " + civilization + " selects unavailable Feudal opening " + openingUnit + ".");
    }
    const openingProducer = producerFor(civilization, openingUnit, "feudal");
    if (openingProducer !== "barracks" && supportsBuilding(civilization, "barracks") && !built.has("barracks")) {
      steps.push(buildStep("feudal-barracks", "Open the barracks for the Feudal army", "feudal", "barracks", 96));
      built.add("barracks");
    }
    const site = addProducer(steps, civilization, openingUnit, "feudal", built, "feudal-opening", 95);
    appendLineUpgrades(steps, civilization, [openingUnit], "feudal", built);
    steps.push(trainStep("feudal-opening-army", "Build the Feudal " + openingUnit.replaceAll("-line", "").replaceAll("-", " ") + " opening force", "feudal", openingUnit, 8, site, 88));
    if (["archer", "crossbowman", "arbalest", "cavalry-archer-line"].includes(openingUnit)) {
      if (supportsBuilding(civilization, "blacksmith") && !built.has("blacksmith")) {
        steps.push(buildStep("feudal-blacksmith", "Open ranged upgrades", "feudal", "blacksmith", 79));
        built.add("blacksmith");
      }
      appendResearch(steps, civilization, "ri-fletching", "feudal", "feudal-fletching", "Research Fletching", 78);
    }
  }
  if (style === "fast-castle") {
    if (supportsBuilding(civilization, "barracks") && !built.has("barracks")) {
      steps.push(buildStep("fast-castle-barracks", "Open the barracks prerequisite for the Fast Castle buildings", "feudal", "barracks", 96));
      built.add("barracks");
    }
    for (const building of ["market", "blacksmith"] as const) {
      if (supportsBuilding(civilization, building) && !built.has(building)) {
        steps.push(buildStep("fast-castle-" + building, "Open the Castle Age " + building.replaceAll("-", " "), "feudal", building, 94));
        built.add(building);
      }
    }
  }
  if (civilization === "cumans") {
    steps.push(buildStep("feudal-second-town-center", "Use the Cuman Feudal Age Town Center bonus", "feudal", "town-center", 92, 2));
  }
  appendLineUpgrades(steps, civilization, armyUnits, "feudal", built);
  ensureAgeBuildings(steps, civilization, "castle-age", "feudal", built);
  appendResearch(steps, civilization, "castle-age", "feudal", "castle-age", "Reach Castle Age", 98);

  const sites = new Map<UnitId, BuildingId>();
  for (const unit of armyUnits) {
    const id = unit === profile.primaryArmy ? "primary-army" : "support-" + unit;
    sites.set(unit, addProducer(steps, civilization, unit, "castle", built, id, unit === profile.primaryArmy ? 92 : 86));
  }
  appendLineUpgrades(steps, civilization, armyUnits, "castle", built);
  if (supportsBuilding(civilization, "town-center") && civilization !== "cumans") {
    steps.push(buildStep("castle-expansion", "Expand the economy with a second Town Center", "castle", "town-center", 65, 2));
  }
  const rangedUnits = armyUnits.filter((unit) => UNIT_METADATA[unit].role === "ranged");
  if (rangedUnits.length && supportsBuilding(civilization, "blacksmith") && !built.has("blacksmith")) {
    steps.push(buildStep("castle-blacksmith", "Open the blacksmith for Imperial ranged upgrades", "castle", "blacksmith", 79));
    built.add("blacksmith");
  }
  if (armyUnits.some((unit) => ["archer", "crossbowman", "arbalest"].includes(unit))) {
    appendResearch(steps, civilization, "ri-crossbow", "castle", "castle-crossbow", "Research Crossbowman", 84);
  }
  if (rangedUnits.length) {
    appendResearch(steps, civilization, "ri-bodkin-arrow", "castle", "castle-bodkin", "Research Bodkin Arrow", 82);
  }
  for (const unit of castleArmyUnits) {
    const id = unit === profile.primaryArmy ? "primary-army" : "support-" + unit;
    const label = unit.replaceAll("-line", "").replaceAll("-", " ");
    const site = sites.get(unit)!;
    if (unit === "arbalest") {
      appendResearch(steps, civilization, "ri-crossbow", "castle", id + "-crossbow-upgrade", "Research Crossbowman", 89);
      const crossbowSite = producerFor(civilization, "crossbowman");
      if (!built.has(crossbowSite)) addProducer(steps, civilization, "crossbowman", "castle", built, id + "-crossbow", 90);
      steps.push(trainStep(id + "-crossbow-castle", "Build the Castle Age crossbow base", "castle", "crossbowman", unit === profile.primaryArmy ? 14 : 6, crossbowSite, 91));
    } else if (ageForUnit(civilization, unit) === "castle") {
      steps.push(trainStep(id + "-castle", label + " in Castle Age", "castle", unit, unit === profile.primaryArmy ? 14 : 6, site, 90));
    }
    if (unit === "pikeman" || unit === "halberdier") {
      appendResearch(steps, civilization, "ri-pikeman", "castle", id + "-castle-pikeman-upgrade", "Research Pikeman", 86);
    }
  }

  ensureAgeBuildings(steps, civilization, "imperial-age", "castle", built);
  appendResearch(steps, civilization, "imperial-age", "castle", "imperial-age", "Reach Imperial Age", 96);
  appendLineUpgrades(steps, civilization, armyUnits, "imperial", built);
  if (rangedUnits.length) appendResearch(steps, civilization, "ri-bracer", "imperial", "imperial-bracer", "Improve ranged damage", 80);
  for (const unit of imperialArmyUnits) {
    const id = unit === profile.primaryArmy ? "primary-army" : "support-" + unit;
    const label = unit.replaceAll("-line", "").replaceAll("-", " ");
    addImperialArmyStep(steps, civilization, unit, id, label, unit === profile.primaryArmy ? 38 : 16, sites.get(unit)!);
  }
  steps.push({
    id: "post-imperial",
    label: "Enter the post-Imperial sustain phase",
    phase: "postImperial",
    priority: 52,
    enabled: true,
    kind: "milestone",
    milestone: "post-imperial-sustain",
  });
  for (const unit of imperialArmyUnits) {
    const id = unit === profile.primaryArmy ? "primary-army" : "support-" + unit;
    const label = unit.replaceAll("-line", "").replaceAll("-", " ");
    addPostImperialArmyStep(steps, unit, id, label, unit === profile.primaryArmy ? 50 : 20, sites.get(unit)!);
  }

  return steps;
}

function signatureResponses(civilization: Civilization, primaryArmy: UnitId, supportArmy: readonly UnitId[]): ResponseRule[] {
  const catalog = CIVILIZATION_CATALOG[civilization];
  const primarySite = producerFor(civilization, primaryArmy);
  const supportUnit = supportArmy[0] ?? primaryArmy;
  const primaryCastleStep = primaryArmy === "arbalest" ? "primary-army-crossbow-castle" : "primary-army-castle";
  const responseSet: ResponseRule[] = [];
  if (catalog.requiresHouses) responseSet.push(housingResponse());

  responseSet.push({
    id: "defend-raid",
    label: "Defend the town when it is attacked",
    enabled: true,
    priority: 100,
    trigger: { kind: "raid", sustainedSeconds: 2, observation: "observed" },
    actions: [
      { kind: "defend", unit: supportUnit, priority: 100 },
      { kind: "retreat", unit: primaryArmy, priority: 90 },
    ],
    recovery: { kind: "timeout", afterSeconds: 30 },
    cooldownSeconds: 45,
    limits: { maxDurationSeconds: 90, maxWorkers: 0, emergencySpend: { food: 0, wood: 0, gold: 0, stone: 0 }, allowPivot: false },
  });
  responseSet.push({
    id: "answer-counter-unit",
    label: "Protect the selected army from cavalry",
    enabled: true,
    priority: 78,
    trigger: { kind: "counter-army", unit: "knight-line", threshold: 2, sustainedSeconds: 8, observation: "either" },
    actions: [
      { kind: "train", unit: supportUnit, count: 4, priority: 85 },
      { kind: "retreat", unit: primaryArmy, priority: 95 },
    ],
    recovery: { kind: "timeout", afterSeconds: 60 },
    cooldownSeconds: 90,
    limits: { maxDurationSeconds: 180, maxWorkers: 4, emergencySpend: { food: 200, wood: 120, gold: 0, stone: 0 }, allowPivot: false },
  });
  if (supportsBuilding(civilization, "watch-tower")) {
    responseSet.push({
      id: "answer-forward-defense",
      label: "Answer a forward building with defense",
      enabled: true,
      priority: 88,
      trigger: { kind: "forward-defense", threshold: 1, sustainedSeconds: 5, observation: "observed" },
      actions: [
        { kind: "build", building: "watch-tower", count: 1, placementId: "defensive-tower", priority: 90 },
        { kind: "defend", unit: supportUnit, priority: 80 },
      ],
      recovery: { kind: "timeout", afterSeconds: 60 },
      cooldownSeconds: 90,
      limits: { maxDurationSeconds: 180, maxWorkers: 3, emergencySpend: { food: 0, wood: 100, gold: 0, stone: 150 }, allowPivot: false },
    });
  }
  responseSet.push({
    id: "recover-placement",
    label: "Retry a blocked army production site",
    enabled: true,
    priority: 82,
    trigger: { kind: "placement-blocked", threshold: 1, sustainedSeconds: 10, observation: "observed" },
    actions: [{ kind: "reset-placement", building: primarySite, priority: 80 }],
    recovery: { kind: "timeout", afterSeconds: 40 },
    cooldownSeconds: 60,
    limits: { maxDurationSeconds: 120, maxWorkers: 2, emergencySpend: { food: 0, wood: 0, gold: 0, stone: 0 }, allowPivot: false },
  });
  responseSet.push({
    id: "foundation-lost",
    label: "Rebuild the selected army's producer after a lost foundation",
    enabled: true,
    priority: 80,
    trigger: { kind: "foundation-lost", sustainedSeconds: 5, observation: "observed" },
    actions: [{ kind: "build", building: primarySite, count: 1, ...(primarySite === "castle" ? { placementId: "castle-defense" } : {}), priority: 80 }],
    recovery: { kind: "timeout", afterSeconds: 45 },
    cooldownSeconds: 90,
    limits: { maxDurationSeconds: 150, maxWorkers: 3, emergencySpend: primarySite === "castle" ? { food: 0, wood: 0, gold: 0, stone: 650 } : { food: 0, wood: 200, gold: 0, stone: 0 }, allowPivot: false },
  });
  responseSet.push({
    id: "resource-depleted",
    label: "Shift workers after an observed resource runs low",
    enabled: false,
    priority: 68,
    trigger: { kind: "resource-depleted", resource: "gold", threshold: 2, sustainedSeconds: 20, observation: "observed" },
    actions: [{ kind: "allocate", resources: { food: 40, wood: 35, gold: 20, stone: 5 }, priority: 60 }],
    recovery: { kind: "timeout", afterSeconds: 90 },
    cooldownSeconds: 180,
    limits: { maxDurationSeconds: 180, maxWorkers: 0, emergencySpend: { food: 0, wood: 0, gold: 0, stone: 0 }, allowPivot: false },
  });
  responseSet.push({
    id: "builder-lost",
    label: "Reassign workers after a lost builder",
    enabled: false,
    priority: 75,
    trigger: { kind: "builder-lost", sustainedSeconds: 5, observation: "observed" },
    actions: [{ kind: "allocate", resources: { food: 45, wood: 30, gold: 15, stone: 10 }, priority: 50 }],
    recovery: { kind: "timeout", afterSeconds: 30 },
    cooldownSeconds: 60,
    limits: { maxDurationSeconds: 90, maxWorkers: 2, emergencySpend: { food: 0, wood: 0, gold: 0, stone: 0 }, allowPivot: false },
  });
  responseSet.push({
    id: "resource-threatened",
    label: "Protect a threatened resource (observation unavailable)",
    enabled: false,
    priority: 70,
    trigger: { kind: "resource-threatened", resource: "gold", sustainedSeconds: 8, observation: "observed" },
    actions: [{ kind: "defend", unit: supportUnit, priority: 60 }],
    recovery: { kind: "timeout", afterSeconds: 45 },
    cooldownSeconds: 90,
    limits: { maxDurationSeconds: 120, maxWorkers: 0, emergencySpend: { food: 0, wood: 0, gold: 0, stone: 0 }, allowPivot: false },
  });
  responseSet.push({
    id: "development-stalled",
    label: "Restore the selected army after a stalled plan",
    enabled: true,
    priority: 84,
    trigger: { kind: "development-stalled", sustainedSeconds: 30, observation: "either" },
    actions: [
      { kind: "allocate", resources: { food: 40, wood: 30, gold: 25, stone: 5 }, priority: 70 },
      { kind: "pivot", stepIds: [primaryCastleStep, "primary-army-imperial"], priority: 60 },
    ],
    recovery: { kind: "timeout", afterSeconds: 120 },
    cooldownSeconds: 180,
    limits: { maxDurationSeconds: 240, maxWorkers: 6, emergencySpend: { food: 100, wood: 100, gold: 50, stone: 650 }, allowPivot: true },
  });
  return responseSet;
}

function signatureMicro(civilization: Civilization, primaryArmy: UnitId, supportArmy: readonly UnitId[]): AdaptiveProject["micro"] {
  const primaryRole = UNIT_METADATA[primaryArmy].role;
  const supportRoles = supportArmy.map((unit) => UNIT_METADATA[unit].role);
  const roles = [primaryRole, ...supportRoles];
  const micro = commonMicro();
  micro.ranged.enabled = roles.includes("ranged");
  micro.melee.enabled = primaryRole === "cavalry" || primaryRole === "infantry";
  micro.siege.enabled = roles.includes("siege");
  micro.screening.enabled = supportRoles.some((role) => role !== primaryRole);
  return micro;
}

function signatureProjectName(civilization: Civilization, mapStyle: MapStyle): string {
  if (mapStyle === "arabia-1v1" && civilization === "britons") return "Greenwood Adaptive Archers";
  if (mapStyle === "arabia-1v1" && civilization === "portuguese") return "Portuguese Castle Guns";
  const profile = getStrategyProfile(civilization, mapStyle);
  const mapName = mapStyle === "arabia-1v1" ? "Arabia" : MAP_PROFILES[mapStyle].label;
  const label = CIVILIZATION_CATALOG[civilization].label;
  const suffix = profile.title.replace(/[^A-Za-z0-9 -]/g, "");
  const fullName = label + " " + mapName + " " + suffix;
  return fullName.length <= 48 ? fullName : fullName.slice(0, 48).trimEnd();
}

function createSignaturePreset(civilization: Civilization, mapStyle: MapStyle): AdaptiveProject {
  const profile = getStrategyProfile(civilization, mapStyle);
  const style: OpeningStyle = mapStyle === "arena-1v1" ? "fast-castle" : profile.openingStyle;
  const villagers = civilization === "chinese" ? [24, 42, 64, 94, 124] : [22, 40, 62, 92, 122];
  const resourceTargets = {
    dark: civilization === "chinese"
      ? { food: 65, wood: 35, gold: 0, stone: 0 }
      : resourceAllocation(style, "dark"),
    feudal: resourceAllocation(style, "feudal"),
    castle: resourceAllocation(style, "castle"),
    imperial: resourceAllocation(style, "imperial"),
    postImperial: resourceAllocation(style, "postImperial"),
  };
  const value: AdaptiveProject = {
    schemaVersion: 2,
    name: signatureProjectName(civilization, mapStyle),
    civilization,
    scenario: { mapStyle: "arabia-1v1", playerCount: 2, resources: "standard", startingAge: "dark", populationLimit: 200 },
    phases: {
      dark: phase(villagers[0], resourceTargets.dark.food, resourceTargets.dark.wood, resourceTargets.dark.gold, resourceTargets.dark.stone),
      feudal: phase(villagers[1], resourceTargets.feudal.food, resourceTargets.feudal.wood, resourceTargets.feudal.gold, resourceTargets.feudal.stone),
      castle: phase(villagers[2], resourceTargets.castle.food, resourceTargets.castle.wood, resourceTargets.castle.gold, resourceTargets.castle.stone),
      imperial: phase(villagers[3], resourceTargets.imperial.food, resourceTargets.imperial.wood, resourceTargets.imperial.gold, resourceTargets.imperial.stone),
      postImperial: phase(villagers[4], resourceTargets.postImperial.food, resourceTargets.postImperial.wood, resourceTargets.postImperial.gold, resourceTargets.postImperial.stone, "post-imperial-sustain"),
    },
    steps: signatureSteps(civilization, mapStyle),
    responses: signatureResponses(civilization, profile.primaryArmy, profile.supportArmy),
    placements: signaturePlacements(civilization),
    micro: signatureMicro(civilization, profile.primaryArmy, profile.supportArmy),
    limits: { allowPivots: true, allowEmergencySpend: true, maxEmergencySpend: { food: 400, wood: 400, gold: 300, stone: 750 }, maxConcurrentResponses: 2, minimumResponseSeconds: 10, strictPlacement: false },
  };
  return adaptiveProjectSchema.parse(applyMapProfile(value, mapStyle));
}

/** Create a civilization-specific editable profile for one supported map. */
export function createPreset(civilization: Civilization, mapStyle: MapStyle = "arabia-1v1"): AdaptiveProject {
  if (!CIVILIZATION_CATALOG[civilization]) {
    throw new Error("No AI strategy is available for civilization: " + String(civilization));
  }
  if (civilization === "britons" || civilization === "portuguese") {
    const value = createLegacyPreset(civilization);
    const mapped = applyMapProfile(value, mapStyle);
    if (mapStyle !== "arabia-1v1") mapped.name = signatureProjectName(civilization, mapStyle);
    return adaptiveProjectSchema.parse(mapped);
  }
  return createSignaturePreset(civilization, mapStyle);
}
