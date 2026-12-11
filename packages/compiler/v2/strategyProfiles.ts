import { CIVILIZATIONS, type Civilization, type MapStyle, type UnitId } from "./model";
import {
  CIVILIZATION_CATALOG,
  RESEARCH_METADATA,
  UNIT_METADATA,
  supportsResearch,
  unitMinAgeForCivilization,
} from "./catalog";

export type OpeningStyle =
  | "archer-pressure"
  | "scout-pressure"
  | "infantry-pressure"
  | "eagle-pressure"
  | "defensive"
  | "fast-castle"
  | "cumans-two-town-centers";

export interface StrategyArmyPlan {
  openingUnit: UnitId | null;
  primaryArmy: UnitId;
  supportArmy: readonly UnitId[];
  castleSupportArmy?: readonly UnitId[];
  imperialSupportArmy?: readonly UnitId[];
}

export interface StrategyProfile extends StrategyArmyPlan {
  title: string;
  description: string;
  signature: string;
  openingStyle: OpeningStyle;
  postImperialGoal: string;
}

/** These unit choices are authored per civilization and drive the preset steps. */
export const STRATEGY_ARMY_PLANS: Record<Civilization, StrategyArmyPlan> = {
  armenians: { openingUnit: "militia-line", primaryArmy: "composite-bowman-line", supportArmy: ["spearman-line"] },
  aztecs: { openingUnit: "eagle-warrior-line", primaryArmy: "eagle-warrior-line", supportArmy: ["jaguar-warrior-line", "mangonel-line"] },
  bengalis: { openingUnit: "archer", primaryArmy: "ratha-ranged-line", supportArmy: ["battle-elephant-line"] },
  berbers: { openingUnit: "scout-cavalry-line", primaryArmy: "camel-archer-line", supportArmy: ["camel-line"] },
  bohemians: { openingUnit: "archer", primaryArmy: "hussite-wagon-line", supportArmy: ["hand-cannoneer"] },
  britons: { openingUnit: "archer", primaryArmy: "arbalest", supportArmy: ["trebuchet"] },
  bulgarians: { openingUnit: "militia-line", primaryArmy: "konnik-line", supportArmy: ["militia-line"] },
  burmese: { openingUnit: "scout-cavalry-line", primaryArmy: "arambai-line", supportArmy: ["battle-elephant-line"] },
  burgundians: { openingUnit: "scout-cavalry-line", primaryArmy: "knight-line", supportArmy: ["coustillier-line"] },
  byzantines: {
    openingUnit: "skirmisher-line",
    primaryArmy: "cataphract-line",
    supportArmy: ["halberdier"],
    castleSupportArmy: ["pikeman"],
    imperialSupportArmy: ["halberdier"],
  },
  celts: { openingUnit: "militia-line", primaryArmy: "woad-raider-line", supportArmy: ["mangonel-line"] },
  chinese: { openingUnit: "archer", primaryArmy: "chu-ko-nu-line", supportArmy: ["knight-line"] },
  cumans: { openingUnit: "scout-cavalry-line", primaryArmy: "kipchak-line", supportArmy: ["knight-line"] },
  danes: { openingUnit: "scout-cavalry-line", primaryArmy: "jomsviking-line", supportArmy: ["spearman-line"] },
  dravidians: { openingUnit: "archer", primaryArmy: "urumi-swordsman-line", supportArmy: ["skirmisher-line"] },
  ethiopians: { openingUnit: "archer", primaryArmy: "shotel-warrior-line", supportArmy: ["arbalest"] },
  franks: { openingUnit: "scout-cavalry-line", primaryArmy: "knight-line", supportArmy: ["throwing-axeman-line"] },
  georgians: { openingUnit: "scout-cavalry-line", primaryArmy: "monaspa-line", supportArmy: ["knight-line"] },
  goths: { openingUnit: "militia-line", primaryArmy: "huskarl-line", supportArmy: ["halberdier"] },
  gurjaras: { openingUnit: "scout-cavalry-line", primaryArmy: "chakram-thrower-line", supportArmy: ["camel-line"] },
  hindustanis: { openingUnit: "scout-cavalry-line", primaryArmy: "ghulam-line", supportArmy: ["camel-line"] },
  huns: { openingUnit: "scout-cavalry-line", primaryArmy: "cavalry-archer-line", supportArmy: ["tarkan-line"] },
  incas: { openingUnit: "archer", primaryArmy: "kamayuk-line", supportArmy: ["mangonel-line"] },
  italians: { openingUnit: "archer", primaryArmy: "genoese-crossbowman-line", supportArmy: ["spearman-line"] },
  japanese: { openingUnit: "militia-line", primaryArmy: "samurai-line", supportArmy: ["archer"] },
  jurchens: { openingUnit: "scout-cavalry-line", primaryArmy: "iron-pagoda-line", supportArmy: ["steppe-lancer-line"] },
  khmer: { openingUnit: "scout-cavalry-line", primaryArmy: "ballista-elephant-line", supportArmy: ["scorpion-line"] },
  khitans: { openingUnit: "scout-cavalry-line", primaryArmy: "liao-dao-line", supportArmy: ["steppe-lancer-line"] },
  koreans: { openingUnit: "archer", primaryArmy: "war-wagon-line", supportArmy: ["scorpion-line"] },
  lithuanians: { openingUnit: "scout-cavalry-line", primaryArmy: "leitis-line", supportArmy: ["knight-line"] },
  magyars: { openingUnit: "scout-cavalry-line", primaryArmy: "cavalry-archer-line", supportArmy: ["magyar-huszar-line"] },
  malay: { openingUnit: "archer", primaryArmy: "karambit-warrior-line", supportArmy: ["battle-elephant-line"] },
  malians: { openingUnit: "militia-line", primaryArmy: "gbeto-line", supportArmy: ["spearman-line"] },
  mapuche: { openingUnit: "archer", primaryArmy: "kona-line", supportArmy: ["spearman-line"] },
  mayans: { openingUnit: "archer", primaryArmy: "plumed-archer-line", supportArmy: ["skirmisher-line"] },
  muisca: { openingUnit: "archer", primaryArmy: "guecha-warrior-line", supportArmy: ["spearman-line"] },
  mongols: { openingUnit: "scout-cavalry-line", primaryArmy: "mangudai-line", supportArmy: ["steppe-lancer-line"] },
  persians: { openingUnit: "scout-cavalry-line", primaryArmy: "war-elephant-line", supportArmy: ["knight-line"] },
  poles: { openingUnit: "scout-cavalry-line", primaryArmy: "knight-line", supportArmy: ["obuch-line"] },
  portuguese: { openingUnit: null, primaryArmy: "organ-gun", supportArmy: ["pikeman", "trebuchet"] },
  romans: { openingUnit: "militia-line", primaryArmy: "centurion-line", supportArmy: ["scorpion-line"] },
  saracens: { openingUnit: "archer", primaryArmy: "mameluke-line", supportArmy: ["camel-line"] },
  saxons: { openingUnit: "archer", primaryArmy: "hearth-troop-line", supportArmy: ["militia-line"] },
  shu: { openingUnit: "scout-cavalry-line", primaryArmy: "white-feather-guard-line", supportArmy: ["spearman-line"] },
  sicilians: { openingUnit: "militia-line", primaryArmy: "serjeant-line", supportArmy: ["mangonel-line"] },
  slavs: { openingUnit: "scout-cavalry-line", primaryArmy: "boyar-line", supportArmy: ["scorpion-line"] },
  spanish: { openingUnit: "scout-cavalry-line", primaryArmy: "conquistador-line", supportArmy: ["knight-line"] },
  teutons: { openingUnit: "militia-line", primaryArmy: "teutonic-knight-line", supportArmy: ["mangonel-line"] },
  tatars: { openingUnit: "scout-cavalry-line", primaryArmy: "keshik-line", supportArmy: ["steppe-lancer-line"] },
  tupi: { openingUnit: "archer", primaryArmy: "blackwood-archer-line", supportArmy: ["spearman-line"] },
  turks: { openingUnit: "scout-cavalry-line", primaryArmy: "janissary-line", supportArmy: ["knight-line"] },
  varangians: { openingUnit: "militia-line", primaryArmy: "jarl-line", supportArmy: ["archer"] },
  vietnamese: { openingUnit: "archer", primaryArmy: "rattan-archer-line", supportArmy: ["battle-elephant-line"] },
  vikings: { openingUnit: "archer", primaryArmy: "berserk-line", supportArmy: ["crossbowman"] },
  wei: { openingUnit: "scout-cavalry-line", primaryArmy: "tiger-cavalry-line", supportArmy: ["mangonel-line"] },
  wu: { openingUnit: "archer", primaryArmy: "fire-archer-line", supportArmy: ["spearman-line"] },
};

const OPENING_STYLES: Record<Civilization, OpeningStyle> = {
  armenians: "infantry-pressure",
  aztecs: "eagle-pressure",
  bengalis: "archer-pressure",
  berbers: "scout-pressure",
  bohemians: "archer-pressure",
  britons: "archer-pressure",
  bulgarians: "infantry-pressure",
  burmese: "scout-pressure",
  burgundians: "scout-pressure",
  byzantines: "defensive",
  celts: "infantry-pressure",
  chinese: "archer-pressure",
  cumans: "cumans-two-town-centers",
  danes: "scout-pressure",
  dravidians: "archer-pressure",
  ethiopians: "archer-pressure",
  franks: "scout-pressure",
  georgians: "scout-pressure",
  goths: "infantry-pressure",
  gurjaras: "scout-pressure",
  hindustanis: "scout-pressure",
  huns: "scout-pressure",
  incas: "archer-pressure",
  italians: "archer-pressure",
  japanese: "infantry-pressure",
  jurchens: "scout-pressure",
  khmer: "scout-pressure",
  khitans: "scout-pressure",
  koreans: "archer-pressure",
  lithuanians: "scout-pressure",
  magyars: "scout-pressure",
  malay: "archer-pressure",
  malians: "infantry-pressure",
  mapuche: "archer-pressure",
  mayans: "archer-pressure",
  muisca: "archer-pressure",
  mongols: "scout-pressure",
  persians: "scout-pressure",
  poles: "scout-pressure",
  portuguese: "fast-castle",
  romans: "infantry-pressure",
  saracens: "archer-pressure",
  saxons: "archer-pressure",
  shu: "scout-pressure",
  sicilians: "infantry-pressure",
  slavs: "scout-pressure",
  spanish: "scout-pressure",
  teutons: "infantry-pressure",
  tatars: "scout-pressure",
  tupi: "archer-pressure",
  turks: "scout-pressure",
  varangians: "infantry-pressure",
  vietnamese: "archer-pressure",
  vikings: "archer-pressure",
  wei: "scout-pressure",
  wu: "archer-pressure",
};

function displayUnit(civilization: Civilization, unit: UnitId): string {
  const unique = CIVILIZATION_CATALOG[civilization];
  const special: Partial<Record<UnitId, string>> = {
    arbalest: "Arbalests",
    archer: "Archers",
    crossbowman: "Crossbowmen",
    "knight-line": "Knights",
    "scout-cavalry-line": "Scouts",
    "spearman-line": "Spearmen",
    pikeman: "Pikemen",
    halberdier: "Halberdiers",
    "eagle-warrior-line": "Eagle Warriors",
    "chu-ko-nu-line": "Chu Ko Nu",
    "throwing-axeman-line": "Throwing Axemen",
    "war-elephant-line": "War Elephants",
    "battle-elephant-line": "Battle Elephants",
    "camel-archer-line": "Camel Archers",
    "war-wagon-line": "War Wagons",
    "organ-gun": "Organ Guns",
    "ratha-ranged-line": "Rathas",
    "hussite-wagon-line": "Hussite Wagons",
    "fire-archer-line": "Fire Archers",
    "militia-line": "Militia",
    "skirmisher-line": "Skirmishers",
    "cavalry-archer-line": "Cavalry Archers",
    "camel-line": "Camel Riders",
    "steppe-lancer-line": "Steppe Lancers",
    "mangonel-line": "Mangonels",
    "scorpion-line": "Scorpions",
    "trebuchet": "Trebuchets",
  };
  if (special[unit]) return special[unit]!;
  if (unique.uniqueUnit === unit) return unique.uniqueUnitLabel;
  return special[unit] ?? UNIT_METADATA[unit].label;
}

function effectiveAge(civilization: Civilization, unit: UnitId): "castle" | "imperial" {
  if (unit === "arbalest") return "imperial";
  return unitMinAgeForCivilization(civilization, unit) === "imperial" ? "imperial" : "castle";
}

function armyTiming(civilization: Civilization, plan: StrategyArmyPlan): string {
  const primaryAge = effectiveAge(civilization, plan.primaryArmy);
  const primaryTiming = primaryAge === "imperial" ? "Imperial Age" : "Castle Age";
  const primaryName = displayUnit(civilization, plan.primaryArmy);
  const castleSupportArmy = plan.castleSupportArmy ?? plan.supportArmy;
  const imperialSupportArmy = plan.imperialSupportArmy ?? plan.supportArmy;
  const supportCastle = castleSupportArmy
    .filter((unit) => effectiveAge(civilization, unit) === "castle")
    .map((unit) => displayUnit(civilization, unit));
  const supportImperial = imperialSupportArmy
    .filter((unit) => effectiveAge(civilization, unit) === "imperial")
    .map((unit) => displayUnit(civilization, unit));
  const supportParts = [
    ...(supportCastle.length ? [supportCastle.join(" and ") + " from Castle Age"] : []),
    ...(supportImperial.length ? [supportImperial.join(" and ") + " from Imperial Age"] : []),
  ];
  return "Develop " + primaryName + " as the main army in " + primaryTiming + (supportParts.length ? ", with " + supportParts.join(" and ") + " supporting it" : "") + ".";
}

function upgradeSummary(civilization: Civilization, plan: StrategyArmyPlan): string {
  const units = new Set([plan.primaryArmy, ...plan.supportArmy]);
  const names: string[] = [];
  let eliteUnique = false;
  for (const unit of units) {
    for (const research of UNIT_METADATA[unit].upgradeResearch) {
      if (!supportsResearch(civilization, research)) continue;
      if (research === "my-unique-unit-upgrade") {
        if (CIVILIZATION_CATALOG[civilization].uniqueUnit === unit) eliteUnique = true;
        continue;
      }
      const label = RESEARCH_METADATA[research].label;
      if (!names.includes(label)) names.push(label);
    }
  }
  if (eliteUnique) names.push("elite " + displayUnit(civilization, CIVILIZATION_CATALOG[civilization].uniqueUnit));
  return names.length ? " Research " + names.join(", ").replace(/, ([^,]*)$/, " and $1") + " upgrades as they become available." : "";
}

export function getStrategyArmyPlan(civilization: Civilization): StrategyArmyPlan {
  const plan = STRATEGY_ARMY_PLANS[civilization];
  if (!plan) throw new Error("No AI strategy is available for civilization: " + String(civilization));
  return plan;
}

export function getStrategyProfile(
  civilization: Civilization,
  mapStyle: MapStyle = "arabia-1v1",
): StrategyProfile {
  const plan = getStrategyArmyPlan(civilization);
  const openingUnit = mapStyle === "arena-1v1" && civilization !== "britons" && civilization !== "portuguese"
    ? null
    : plan.openingUnit;
  const primaryName = displayUnit(civilization, plan.primaryArmy);
  const supportNames = plan.supportArmy.map((unit) => displayUnit(civilization, unit));
  const supportText = supportNames.join(" and ");
  const openingText = openingUnit
    ? "Open with " + displayUnit(civilization, openingUnit) + " in Feudal Age."
    : "Use the Arena market-and-blacksmith route to reach Castle Age without a Feudal army.";
  const mapOpening = mapStyle === "nomad-1v1"
    ? "Establish the first Town Center before the normal economy and age-up steps."
    : mapStyle === "mega-random-1v1"
      ? "Confirm or establish the starting Town Center before following the rest of the plan."
      : "";
  let description = openingText + " " + armyTiming(civilization, plan) + " Continue replacing losses in " + primaryName + " and " + supportText + " during post-Imperial.";
  if (civilization === "britons") {
    description = "Open with Archers in Feudal Age, grow them as Crossbowmen in Castle Age, then research Arbalest for Imperial Age. Add Trebuchets for siege support during post-Imperial.";
  } else if (civilization === "portuguese") {
    description = "Reach Castle Age through the Market and Blacksmith route, build a Castle for Organ Guns, and add Pikemen in Castle Age. Research Chemistry in Imperial Age; add Trebuchets during post-Imperial.";
  } else if (civilization === "chinese") {
    description = mapStyle === "arena-1v1"
      ? "Use a food-first Dark Age and research Loom early, then take the protected fast-Castle route into Chu Ko Nu with Knight support. Skip a Feudal archer army on Arena."
      : "Use a food-first Dark Age and research Loom early. Open with Archers in Feudal Age, then build Chu Ko Nu with Knight support from Castle Age through post-Imperial.";
  } else if (civilization === "huns") {
    description = mapStyle === "arena-1v1"
      ? "Skip Feudal Scouts and house construction on Arena, then develop Cavalry Archers as the main army with Tarkan support from Castle Age onward."
      : "Open with Scouts in Feudal Age and skip house construction. Develop Cavalry Archers as the main Castle Age army, supported by Tarkans from Castle Age onward.";
  }
  const upgrades = upgradeSummary(civilization, plan);
  const additionalUpgrades = upgrades
    .replace(/^ Research /, "")
    .replace(/ upgrades as they become available\.$/, "")
    .split(/, | and /)
    .filter((name) => !description.toLowerCase().includes(name.toLowerCase()));
  if (additionalUpgrades.length) {
    const text = "Research " + additionalUpgrades.join(", ").replace(/, ([^,]*)$/, " and $1") + " upgrades as they become available.";
    description += " " + text;
  }
  if (mapOpening) description += " " + mapOpening;
  const supportDescription = supportNames.join(" and ");
  const title = primaryName + (supportDescription ? " with " + supportDescription : "");

  const postImperialGoal = civilization === "britons"
    ? "Maintain Arbalests and add Trebuchets in post-Imperial."
    : civilization === "portuguese"
      ? "Maintain Organ Guns and add Trebuchets in post-Imperial."
      : "Keep replacing losses in " + primaryName + " and " + supportText + "; maintain the selected economy and production goals.";

  return {
    title,
    description,
    signature: title,
    openingStyle: mapStyle === "arena-1v1" && civilization !== "britons" && civilization !== "portuguese" ? "fast-castle" : OPENING_STYLES[civilization],
    postImperialGoal,
    openingUnit,
    primaryArmy: plan.primaryArmy,
    supportArmy: plan.supportArmy,
    ...(plan.castleSupportArmy ? { castleSupportArmy: plan.castleSupportArmy } : {}),
    ...(plan.imperialSupportArmy ? { imperialSupportArmy: plan.imperialSupportArmy } : {}),
  };
}

export const STRATEGY_PROFILES: Record<Civilization, StrategyProfile> = Object.fromEntries(
  CIVILIZATIONS.map((civilization) => [civilization, getStrategyProfile(civilization)]),
) as Record<Civilization, StrategyProfile>;
