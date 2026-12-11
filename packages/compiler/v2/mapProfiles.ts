import { MAP_STYLES, type MapStyle } from "./model";
import {
  adaptiveProjectSchema,
  type AdaptiveProject,
  type ResourceAllocation,
  type StrategyStep,
} from "./model";

export { MAP_STYLES };

export type MapProfile = {
  label: string;
  description: string;
  /** Map data is selected by the user. Native detection is still unverified. */
  status: "test-build";
  townCenterStart: "present" | "absent" | "variable";
  uncertainty: string;
  coverageNote: string;
};

/**
 * Map-specific strategy presets. These profiles guide the exported plan but do
 * not detect the selected map or seed from inside a match. Keep claims about
 * location and resources tied to what the AI can actually observe.
 */
export const MAP_PROFILES: Record<MapStyle, MapProfile> = {
  "arabia-1v1": {
    label: "Arabia",
    description:
      "Open land start. Use the existing Dark Age economy and add early scouting, ranged pressure and flexible defense.",
    status: "test-build",
    townCenterStart: "present",
    uncertainty:
      "Resource locations and safe wall routes vary by seed and must be found in play.",
    coverageNote: "Land strategy. Native in-game behavior is unverified.",
  },
  "arena-1v1": {
    label: "Arena",
    description:
      "Closed land start. Prepare a protected economy, Castle Age timing and production near home before sending pressure forward.",
    status: "test-build",
    townCenterStart: "present",
    uncertainty:
      "The preset cannot assume exact wall openings, relic positions or opponent access.",
    coverageNote: "Land strategy. Native in-game behavior is unverified.",
  },
  "arabian-desert-1v1": {
    label: "Arabian Desert",
    description:
      "Open land start. Use the Arabia plan as a baseline while scouting exposed resources and nearby approaches.",
    status: "test-build",
    townCenterStart: "present",
    uncertainty:
      "Terrain and resource placements vary. Treat unseen locations as unknown.",
    coverageNote: "Land strategy. Native in-game behavior is unverified.",
  },
  "nomad-1v1": {
    label: "Nomad",
    description:
      "No starting Town Center. Assign the opening villagers to establish one before the normal economy and age-up plan begins.",
    status: "test-build",
    townCenterStart: "absent",
    uncertainty:
      "The safe Town Center site and nearby resources must be chosen from observed map information.",
    coverageNote:
      "Land economy only. Docks and fishing are outside this profile.",
  },
  "mega-random-1v1": {
    label: "MegaRandom",
    description:
      "Variable land-map start. Use a short scout-and-settle opening, then continue only when the required Town Center and resources are available.",
    status: "test-build",
    townCenterStart: "variable",
    uncertainty:
      "Starting villagers, buildings and resources can differ by seed. The preset cannot treat one opening layout as certain.",
    coverageNote:
      "Land economy only. Water and transport starts are outside this profile.",
  },
};

const allocation = (
  food: number,
  wood: number,
  gold: number,
  stone: number,
): ResourceAllocation => ({ food, wood, gold, stone });

function moveResourceShare(
  project: AdaptiveProject,
  phase: "feudal" | "castle",
  from: keyof ResourceAllocation,
  to: keyof ResourceAllocation,
  requested: number,
): void {
  const resources = project.phases[phase].resources;
  const moved = Math.min(requested, resources[from]);
  resources[from] -= moved;
  resources[to] += moved;
}

function updatePlacement(
  project: AdaptiveProject,
  id: string,
  update: (placement: AdaptiveProject["placements"][number]) => void,
): void {
  const placement = project.placements.find((item) => item.id === id);
  if (placement) update(placement);
}

function addOpeningTownCenter(project: AdaptiveProject): void {
  const id = "map-opening-town-center";
  const normalOpeningAllocation = structuredClone(
    project.phases.dark.resources,
  );
  const setupAllocation: StrategyStep = {
    id: "map-opening-allocation",
    label: "Use a short wood-focused allocation for the opening Town Center",
    phase: "dark",
    priority: 100,
    enabled: true,
    kind: "allocate",
    resources: allocation(20, 80, 0, 0),
  };
  const openingTownCenter: StrategyStep = {
    id,
    label:
      project.scenario.mapStyle === "nomad-1v1"
        ? "Establish the starting Town Center"
        : "Confirm or establish the starting Town Center",
    phase: "dark",
    priority: 100,
    enabled: true,
    kind: "build",
    building: "town-center",
    count: 1,
    builderCount: 3,
  };
  const normalAllocation: StrategyStep = {
    id: "map-opening-allocation-reset",
    label: "Return to the civilization's Dark Age resource plan",
    phase: "dark",
    priority: 90,
    enabled: true,
    kind: "allocate",
    resources: normalOpeningAllocation,
  };

  project.steps = [
    setupAllocation,
    openingTownCenter,
    normalAllocation,
    ...project.steps.filter(
      (step) =>
        step.id !== id &&
        !(
          step.kind === "build" &&
          step.building === "town-center" &&
          step.phase === "dark"
        ),
    ),
  ];
}

function prepareNomad(project: AdaptiveProject): void {
  addOpeningTownCenter(project);

  // The Town Center itself uses native default placement. The following
  // lumber camp waits for that completed Town Center, then anchors at home.
  updatePlacement(project, "wood-camp", (placement) => {
    placement.anchor = "home-town-center";
    delete placement.anchorBuilding;
    placement.direction = "around";
    placement.distance = 0;
    placement.observedOnly = false;
  });

  // An emergency house can occur before the TC is founded. Use normal native
  // placement until the camp-and-town layout has been established.
  for (const response of project.responses) {
    if (response.trigger.kind !== "housing-shortage") continue;
    for (const action of response.actions) {
      if (action.kind === "build") delete action.placementId;
    }
  }
}

function prepareArena(project: AdaptiveProject): void {
  updatePlacement(project, "forward-range", (placement) => {
    placement.label = "Keep early production protected near the town center";
    placement.anchor = "production";
    placement.direction = "around";
    placement.distance = 0;
    placement.observedOnly = false;
  });
  updatePlacement(project, "castle-defense", (placement) => {
    placement.label = "Defend the town center while securing forward space";
    placement.anchor = "home-town-center";
    placement.direction = "toward-enemy";
    placement.distance = 8;
    placement.observedOnly = true;
  });
  moveResourceShare(project, "feudal", "wood", "gold", 5);
}

function prepareOpenDesert(project: AdaptiveProject): void {
  updatePlacement(project, "forward-range", (placement) => {
    placement.label = "Keep early production near a protected base";
    placement.anchor = "production";
    placement.direction = "around";
    placement.distance = 0;
    placement.observedOnly = false;
  });
  updatePlacement(project, "wood-camp", (placement) => {
    placement.label = "Keep the first woodline close to protected production";
  });
  moveResourceShare(project, "feudal", "food", "wood", 5);
}

function prepareMegaRandom(project: AdaptiveProject): void {
  addOpeningTownCenter(project);
  updatePlacement(project, "forward-range", (placement) => {
    placement.label = "Place production at home until an enemy is discovered";
    placement.anchor = "production";
    placement.direction = "around";
    placement.distance = 0;
    placement.observedOnly = false;
  });
}

/** Apply a map-specific opening and economy to a copy of the chosen preset. */
export function applyMapProfile(
  input: AdaptiveProject,
  mapStyle: MapStyle,
): AdaptiveProject {
  const project = structuredClone(input);
  project.scenario.mapStyle = mapStyle;

  switch (mapStyle) {
    case "arena-1v1":
      prepareArena(project);
      break;
    case "arabian-desert-1v1":
      prepareOpenDesert(project);
      break;
    case "nomad-1v1":
      prepareNomad(project);
      break;
    case "mega-random-1v1":
      prepareMegaRandom(project);
      break;
    case "arabia-1v1":
      break;
  }

  return adaptiveProjectSchema.parse(project);
}
