import assert from "node:assert/strict";
import test from "node:test";
import { createPreset } from "../packages/compiler/v2/presets";
import { getStrategyArmyPlan, getStrategyProfile } from "../packages/compiler/v2/strategyProfiles";
import type { Civilization } from "../packages/compiler/v2/model";

test("missing preset or strategy reports the requested civilization", () => {
  const missing = "future-civilization" as Civilization;
  assert.throws(
    () => createPreset(missing),
    /No AI strategy is available for civilization: future-civilization/,
  );
  assert.throws(
    () => getStrategyProfile(missing),
    /No AI strategy is available for civilization: future-civilization/,
  );
  assert.throws(
    () => getStrategyArmyPlan(missing),
    /No AI strategy is available for civilization: future-civilization/,
  );
});

test("Chinese and Huns opening copy matches Arabia and Arena preset steps", () => {
  const chineseArabia = createPreset("chinese", "arabia-1v1");
  const chineseArena = createPreset("chinese", "arena-1v1");
  assert.ok(chineseArabia.steps.some((step) => step.id === "feudal-opening-army"));
  assert.ok(!chineseArena.steps.some((step) => step.id === "feudal-opening-army"));
  assert.ok(chineseArabia.steps.findIndex((step) => step.id === "loom") < chineseArabia.steps.findIndex((step) => step.id === "feudal-age"));
  assert.deepEqual(chineseArabia.phases.dark.resources, { food: 65, wood: 35, gold: 0, stone: 0 });
  assert.match(getStrategyProfile("chinese", "arabia-1v1").description, /Open with Archers in Feudal Age/);
  assert.match(getStrategyProfile("chinese", "arena-1v1").description, /Skip a Feudal archer army/);

  const hunsArabia = createPreset("huns", "arabia-1v1");
  const hunsArena = createPreset("huns", "arena-1v1");
  assert.ok(hunsArabia.steps.some((step) => step.id === "feudal-opening-army"));
  assert.ok(!hunsArena.steps.some((step) => step.id === "feudal-opening-army"));
  assert.ok(!hunsArena.steps.some((step) => step.kind === "build" && step.building === "house"));
  assert.ok(!hunsArena.responses.some((response) => response.trigger.kind === "housing-shortage"));
  assert.match(getStrategyProfile("huns", "arabia-1v1").description, /Open with Scouts in Feudal Age/);
  assert.match(getStrategyProfile("huns", "arena-1v1").description, /Skip Feudal Scouts/);
});

test("Dark Age food drop-off preserves reviewed civilization replacements", () => {
  const poles = createPreset("poles");
  assert.ok(poles.steps.some((step) => step.kind === "build" && step.id === "dark-folwark"));
  for (const civilization of ["incas", "mapuche", "muisca", "tupi"] as const) {
    const project = createPreset(civilization);
    assert.ok(project.steps.some((step) => step.kind === "build" && step.id === "dark-settlement"), civilization);
  }
  for (const civilization of ["britons", "huns", "chinese"] as const) {
    const project = createPreset(civilization);
    assert.ok(project.steps.some((step) => step.kind === "build" && step.building === "mill"), civilization);
  }
});

test("reviewed unit-line upgrades follow their civilization-specific ages", () => {
  assert.match(getStrategyProfile("chinese").description, /Chu Ko Nu/);
  assert.match(getStrategyProfile("franks").description, /Throwing Axemen/);
  assert.match(getStrategyProfile("franks").description, /Cavalier/);
  assert.match(getStrategyProfile("franks").description, /Paladin/);
  assert.match(getStrategyProfile("huns").description, /Heavy Cavalry Archer/);

  const franks = createPreset("franks");
  const cavalier = franks.steps.find((step) => step.kind === "research" && step.research === "ri-cavalier");
  const paladin = franks.steps.find((step) => step.kind === "research" && step.research === "ri-paladin");
  const frankKnightImperial = franks.steps.findIndex((step) => step.kind === "train" && step.unit === "knight-line" && step.phase === "imperial");
  assert.equal(cavalier?.phase, "imperial");
  assert.equal(paladin?.phase, "imperial");
  assert.ok(franks.steps.indexOf(cavalier!) < franks.steps.indexOf(paladin!));
  assert.ok(franks.steps.indexOf(paladin!) < frankKnightImperial);

  const burgundians = createPreset("burgundians");
  const burgundianCavalier = burgundians.steps.find((step) => step.kind === "research" && step.research === "ri-cavalier");
  const burgundianKnightCastle = burgundians.steps.findIndex((step) => step.kind === "train" && step.unit === "knight-line" && step.phase === "castle");
  assert.equal(burgundianCavalier?.phase, "castle");
  assert.ok(burgundians.steps.indexOf(burgundianCavalier!) < burgundianKnightCastle);

  const huns = createPreset("huns");
  const heavyCavalryArcher = huns.steps.find((step) => step.kind === "research" && step.research === "ri-heavy-cavalry-archer");
  const hunsImperialCavalryArchers = huns.steps.findIndex((step) => step.kind === "train" && step.unit === "cavalry-archer-line" && step.phase === "imperial");
  assert.equal(heavyCavalryArcher?.phase, "imperial");
  assert.ok(huns.steps.indexOf(heavyCavalryArcher!) < hunsImperialCavalryArchers);

  const byzantines = createPreset("byzantines");
  const byzantineCastlePikes = byzantines.steps.findIndex((step) => step.kind === "train" && step.unit === "pikeman" && step.phase === "castle");
  const byzantineCastleHalberdiers = byzantines.steps.find((step) => step.kind === "train" && step.unit === "halberdier" && step.phase === "castle");
  const byzantinePikeUpgrade = byzantines.steps.find((step) => step.kind === "research" && step.research === "ri-pikeman");
  const byzantineHalberdUpgrade = byzantines.steps.find((step) => step.kind === "research" && step.research === "ri-halberdier");
  const byzantineImperialHalberdiers = byzantines.steps.findIndex((step) => step.kind === "train" && step.unit === "halberdier" && step.phase === "imperial");
  assert.ok(byzantineCastlePikes >= 0);
  assert.equal(byzantineCastleHalberdiers, undefined);
  assert.equal(byzantinePikeUpgrade?.phase, "castle");
  assert.equal(byzantineHalberdUpgrade?.phase, "imperial");
  assert.ok(byzantines.steps.indexOf(byzantinePikeUpgrade!) < byzantineCastlePikes);
  assert.ok(byzantines.steps.indexOf(byzantineHalberdUpgrade!) < byzantineImperialHalberdiers);
  assert.match(getStrategyProfile("byzantines").description, /Pikemen from Castle Age and Halberdiers from Imperial Age/);
});
