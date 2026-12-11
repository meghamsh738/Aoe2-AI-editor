import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  CIVILIZATIONS,
  MAP_STYLES,
  compileAdaptive,
  createPreset,
  parseAdaptiveProject,
  evaluateAdaptive,
  type AdaptiveProject,
  type AdaptiveSituation,
} from "../packages/compiler/v2";
import { STRATEGY_PROFILES } from "../packages/compiler/v2/strategyProfiles";
import { MAP_PROFILES } from "../packages/compiler/v2/mapProfiles";
import { CIVILIZATION_CATALOG } from "../packages/compiler/v2/catalog";

test("every map and civilization has its own named, editable, reproducible export", () => {
  assert.equal(CIVILIZATIONS.length, 56);
  assert.deepEqual(
    Object.keys(STRATEGY_PROFILES).sort(),
    [...CIVILIZATIONS].sort(),
  );
  const names = new Set<string>();
  for (const civ of CIVILIZATIONS) {
    for (const map of MAP_STYLES) {
      const project = createPreset(civ, map);
      const compiled = compileAdaptive(project);
      assert.equal(project.civilization, civ);
      assert.equal(project.scenario.mapStyle, map);
      assert.ok(
        !names.has(project.name),
        `Duplicate exported name: ${project.name}`,
      );
      names.add(project.name);
      const errors = compiled.diagnostics.filter((d) => d.severity === "error");
      assert.deepEqual(
        errors,
        [],
        `${civ} / ${map}: ${JSON.stringify(errors)}`,
      );
      assert.ok(compiled.script);
      assert.equal(compiled.files[project.name + ".ai"], "");
      assert.equal(compiled.files[project.name + ".per"], compiled.script);
      assert.ok(
        compiled.files["README.txt"].includes(CIVILIZATION_CATALOG[civ].label),
      );
      assert.ok(compiled.files["README.txt"].includes(MAP_PROFILES[map].label));
      const saved = parseAdaptiveProject(
        compiled.files[project.name + ".workshop.json"],
      );
      assert.deepEqual(saved, project);
      assert.equal(compileAdaptive(saved).script, compiled.script);
      saved.phases.castle.villagers += 1;
      const edited = compileAdaptive(saved);
      const reopened = parseAdaptiveProject(edited.files[saved.name + ".workshop.json"]);
      assert.deepEqual(reopened, saved);
      assert.notEqual(edited.script, compiled.script, `${civ} / ${map}: worker target edit`);
    }
  }
});

test("pre-expansion v2 projects keep all authored values and still export", () => {
  for (const filename of [
    "Greenwood Adaptive Archers",
    "Portuguese Castle Guns",
  ]) {
    const json = readFileSync(
      new URL(
        `../examples/adaptive/${filename}.workshop.json`,
        import.meta.url,
      ),
      "utf8",
    );
    const project = parseAdaptiveProject(json);
    const compiled = compileAdaptive(project);
    assert.ok(compiled.script, JSON.stringify(compiled.diagnostics));
    assert.deepEqual(
      JSON.parse(compiled.files[project.name + ".workshop.json"]),
      JSON.parse(json),
    );
  }
});

// Supply observed outcomes to the policy checker. This exercises the graduation
// condition without predicting when (or whether) a real match will supply them.
function developedSnapshot(
  project: AdaptiveProject,
): Partial<AdaptiveSituation> {
  const snapshot: Partial<AdaptiveSituation> = {
    age: "imperial",
    gameSeconds: 3600,
    villagers: 120,
    housingHeadroom: 40,
    completedUnits: { villager: 120 },
    completedBuildings: { "town-center": 1 },
    completedResearch: [],
  };
  for (const step of project.steps.filter((s) => s.enabled)) {
    if (step.kind === "build") {
      const counts = snapshot.completedBuildings!;
      counts[step.building] = Math.max(counts[step.building] ?? 0, step.count);
    } else if (step.kind === "train") {
      const counts = snapshot.completedUnits!;
      counts[step.unit] = Math.max(counts[step.unit] ?? 0, step.count);
    } else if (step.kind === "research")
      snapshot.completedResearch!.push(step.research);
  }
  return snapshot;
}

test("all civilization and map plans can reach their selected post-Imperial milestone on observed outcomes", () => {
  for (const civ of CIVILIZATIONS) for (const map of MAP_STYLES) {
    const project = createPreset(civ, map);
    const snapshot = developedSnapshot(project);
    const empty = evaluateAdaptive(project, {
      age: "imperial",
      completedBuildings: {},
      completedUnits: {},
    });
    assert.equal(empty.phase, "imperial", civ);
    let time = 0;
    let result = evaluateAdaptive(project, { gameSeconds: time });
    for (const age of ["dark", "feudal", "castle", "imperial"] as const) {
      // Multiple passes let lower-priority steps observe earlier outcomes.
      for (
        let tick = 0;
        tick <= project.steps.filter((step) => step.phase === age).length + 2;
        tick++
      ) {
        result = evaluateAdaptive(project, {
          ...snapshot,
          age,
          gameSeconds: ++time,
          memory: result.memory,
        });
        if (result.phase === "postImperial") break;
      }
    }
    assert.equal(
      result.phase,
      "postImperial",
      `${civ} / ${map}: ${result.diagnostics.join(", ")}`,
    );
  }
});

test("pilot civilizations on every map enter temporary defense, recover, and respect cooldown", () => {
  for (const civ of ["britons", "portuguese", "franks", "aztecs", "huns", "chinese"] as const) {
    for (const map of MAP_STYLES) {
      const project = createPreset(civ, map);
      const raid = project.responses.find(rule => rule.enabled && rule.trigger.kind === "raid");
      assert.ok(raid, `${civ} / ${map}: missing raid response`);
      const snapshot: Partial<AdaptiveSituation> = {
        age: "castle", housingHeadroom: 30, completedBuildings: { "town-center": 1 },
        gameSeconds: 100, townUnderAttack: true,
      };
      const armed = evaluateAdaptive(project, snapshot);
      const start = 100 + raid.trigger.sustainedSeconds;
      const active = evaluateAdaptive(project, { ...snapshot, gameSeconds: start, memory: armed.memory });
      const isActive = (result: typeof active) => result.responses.find(row => row.id === raid.id)?.active;
      assert.equal(isActive(active), true, `${civ} / ${map}: sustained raid`);
      const recoveredAt = start + Math.max(project.limits.minimumResponseSeconds,
        raid.recovery.kind === "timeout" ? raid.recovery.afterSeconds : 0) + 1;
      const recovered = evaluateAdaptive(project, {
        ...snapshot, gameSeconds: recoveredAt, townUnderAttack: false, memory: active.memory,
      });
      assert.equal(isActive(recovered), false, `${civ} / ${map}: recovery`);
      const cooling = evaluateAdaptive(project, {
        ...snapshot, gameSeconds: recoveredAt + 1, memory: recovered.memory,
      });
      assert.equal(isActive(cooling), false, `${civ} / ${map}: cooldown`);
    }
  }
});
