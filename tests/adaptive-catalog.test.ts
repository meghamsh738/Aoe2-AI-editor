import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  BUILDING_METADATA,
  CATALOG_PROVENANCE,
  CIVILIZATION_CATALOG,
  RESEARCH_METADATA,
  UNIT_METADATA,
  productionBuildingsForUnit,
  researchMinAgeForCivilization,
} from "../packages/compiler/v2/catalog";
import { PINNED_CIVILIZATION_SOURCE } from "../packages/compiler/v2/civilizationSource";
import { CIVILIZATIONS } from "../packages/compiler/v2/model";
const evidence = JSON.parse(
  fs.readFileSync(
    new URL("./fixtures/civilization-availability.json", import.meta.url),
    "utf8",
  ),
);
test("catalog availability agrees with the pinned independent civilization data subset", () => {
  for (const civilization of ["britons", "portuguese"] as const) {
    const actual = CIVILIZATION_CATALOG[civilization];
    for (const key of ["units", "buildings", "research"] as const) {
      for (const identifier of evidence.civilizations[civilization][key]) {
        assert.ok(
          new Set<string>(actual[key] as readonly string[]).has(identifier),
          `${civilization} ${identifier} from the earlier reviewed set is missing`,
        );
      }
    }
  }
});

test("the pinned catalog covers every standard civilization and unique unit", () => {
  assert.equal(CIVILIZATIONS.length, 56);
  assert.equal(Object.keys(CIVILIZATION_CATALOG).length, 56);
  assert.equal(PINNED_CIVILIZATION_SOURCE.source.revision, CATALOG_PROVENANCE.gameDataRevision);
  assert.equal(PINNED_CIVILIZATION_SOURCE.source.sourceLicense, "MIT");
  assert.equal(Object.keys(PINNED_CIVILIZATION_SOURCE.civilizations).length, 56);

  for (const civilization of CIVILIZATIONS) {
    const entry = CIVILIZATION_CATALOG[civilization];
    const source = PINNED_CIVILIZATION_SOURCE.civilizations[civilization];
    assert.ok(entry.label, `${civilization} has a display name`);
    assert.ok(entry.units.includes(entry.uniqueUnit), `${civilization} supports its unique unit`);
    assert.ok(entry.uniqueUnitLabel);
    assert.ok(entry.uniqueUnitProductionBuildings.length > 0);
    assert.ok(entry.uniqueUnitEnemyToken.match(/^\d+$/));
    const sourceUnitIds = new Set<number>(source.sourceUnits as readonly number[]);
    assert.ok(sourceUnitIds.has(source.uniqueUnitId));
    assert.ok(sourceUnitIds.has(source.eliteUniqueUnitId));
    assert.equal(
      entry.units.includes("trebuchet"),
      sourceUnitIds.has(331),
      `${civilization} regular trebuchet availability matches its pinned tech tree`,
    );
    assert.equal(
      entry.units.includes("traction-trebuchet"),
      sourceUnitIds.has(1942),
      `${civilization} traction trebuchet availability matches its pinned tech tree`,
    );
  }
});

test("Shu, Wei and Wu use their Imperial Traction Trebuchet from the Siege Workshop", () => {
  for (const civilization of ["shu", "wei", "wu"] as const) {
    assert.equal(CIVILIZATION_CATALOG[civilization].units.includes("trebuchet"), false);
    assert.equal(CIVILIZATION_CATALOG[civilization].units.includes("traction-trebuchet"), true);
    assert.deepEqual(
      productionBuildingsForUnit(civilization, "traction-trebuchet"),
      ["siege-workshop"],
    );
    assert.equal(
      UNIT_METADATA["traction-trebuchet"].nativeToken,
      "1942",
    );
    assert.equal(UNIT_METADATA["traction-trebuchet"].minAge, "imperial");
    assert.deepEqual(UNIT_METADATA["traction-trebuchet"].cost, {
      food: 0,
      wood: 175,
      gold: 210,
      stone: 0,
    });
  }
});

test("unit lines keep exact tier tokens separate from shared line tokens", () => {
  for (const unit of ["archer", "crossbowman", "arbalest"] as const) {
    assert.equal(UNIT_METADATA[unit].nativeToken, unit);
    assert.equal(UNIT_METADATA[unit].lineToken, "archer-line");
    assert.equal(UNIT_METADATA[unit].lineId, UNIT_METADATA.archer.lineId);
  }
  assert.equal(UNIT_METADATA["elite-skirmisher"].lineToken, "skirmisher-line");
  assert.equal(UNIT_METADATA.pikeman.lineToken, "spearman-line");
  assert.equal(UNIT_METADATA.halberdier.lineToken, "spearman-line");
  assert.equal(UNIT_METADATA["karambit-warrior-line"].populationCost, 0.5);
  assert.equal(UNIT_METADATA["battle-elephant-line"].populationCost, 1);
});

test("unit and technology producers and age gates match the pinned game data", () => {
  assert.deepEqual(productionBuildingsForUnit("britons", "militia-line"), ["barracks"]);
  assert.deepEqual(productionBuildingsForUnit("britons", "scout-cavalry-line"), ["stable"]);
  assert.deepEqual(productionBuildingsForUnit("sicilians", "spearman-line"), ["barracks", "donjon"]);
  assert.ok(productionBuildingsForUnit("sicilians", "serjeant-line").includes("donjon"));
  assert.ok(productionBuildingsForUnit("bulgarians", "konnik-line").includes("krepost"));
  assert.equal(BUILDING_METADATA.krepost.sourceId, 1251);
  assert.deepEqual(RESEARCH_METADATA["ri-crossbow"].cost, {
    food: 175,
    wood: 0,
    gold: 100,
    stone: 0,
  });
  assert.deepEqual(RESEARCH_METADATA["ri-crossbow"].productionBuildings, ["archery-range"]);
  assert.equal(RESEARCH_METADATA["ri-crossbow"].minAge, "castle");
  assert.deepEqual(RESEARCH_METADATA["ri-arbalest"].prerequisiteResearch, ["ri-crossbow"]);
  assert.equal(RESEARCH_METADATA["ri-cavalier"].minAge, "imperial");
  assert.equal(researchMinAgeForCivilization("burgundians", "ri-cavalier"), "castle");
  assert.equal(researchMinAgeForCivilization("franks", "ri-cavalier"), "imperial");
  assert.deepEqual(UNIT_METADATA["knight-line"].upgradeResearch, ["ri-cavalier", "ri-paladin"]);
  assert.deepEqual(UNIT_METADATA["cavalry-archer-line"].upgradeResearch, ["ri-heavy-cavalry-archer"]);
});

test("civilization exceptions stay in the catalog", () => {
  assert.equal(CIVILIZATION_CATALOG.huns.requiresHouses, false);
  assert.equal(CIVILIZATION_CATALOG.khitans.foodProductionBuilding, "pasture");
  assert.ok(CIVILIZATION_CATALOG.incas.resourceDropoffBuildings.wood.includes("settlement"));
  assert.ok(CIVILIZATION_CATALOG.mapuche.resourceDropoffBuildings.gold.includes("settlement"));
  assert.ok(CIVILIZATION_CATALOG.muisca.resourceDropoffBuildings.stone.includes("settlement"));
  assert.ok(CIVILIZATION_CATALOG.tupi.resourceDropoffBuildings.food.includes("settlement"));
  assert.ok(CIVILIZATION_CATALOG.armenians.resourceDropoffBuildings.wood.includes("mule-cart"));
  assert.ok(CIVILIZATION_CATALOG.georgians.resourceDropoffBuildings.gold.includes("mule-cart"));
  assert.ok(CIVILIZATION_CATALOG.poles.resourceDropoffBuildings.food.includes("folwark"));
});
