import assert from "node:assert/strict";
import { test } from "node:test";
import { compileAdaptive } from "../packages/compiler/v2";
import { buildAdaptiveIR } from "../packages/compiler/v2/ir";
import { createPreset } from "../packages/compiler/v2/presets";

const selectedMilestone = {
  id: "selected-post-imperial-goal",
  label: "Start post-Imperial development",
  phase: "postImperial" as const,
  priority: 50,
  enabled: true,
  kind: "milestone" as const,
  milestone: "selected-development-goal",
};

const additionalMilestone = {
  id: "secondary-post-imperial-goal",
  label: "Record a later strategy checkpoint",
  phase: "postImperial" as const,
  priority: 40,
  enabled: true,
  kind: "milestone" as const,
  milestone: "secondary-development-goal",
};

function projectWithPostImperialGoals() {
  const project = createPreset("britons");
  project.phases.postImperial.milestone = selectedMilestone.milestone;
  const existing = project.steps.findIndex(
    (step) => step.id === "post-imperial",
  );
  project.steps.splice(existing, 1, selectedMilestone);
  return project;
}

test("only the selected post-Imperial milestone opens the phase", () => {
  const project = projectWithPostImperialGoals();
  const selectedIndex = project.steps.findIndex(
    (step) => step.id === selectedMilestone.id,
  );
  project.steps.splice(selectedIndex + 1, 0, additionalMilestone);

  const ir = buildAdaptiveIR(project);
  const selectedRule = ir.rules.find(
    (rule) => rule.id === `step-${selectedMilestone.id}-complete`,
  );
  const laterRule = ir.rules.find(
    (rule) => rule.id === `step-${additionalMilestone.id}-complete`,
  );
  assert.ok(selectedRule);
  assert.ok(laterRule);
  assert.ok(
    selectedRule.actions.includes(`(set-goal ${ir.phaseGoals.postImperial} 1)`),
  );
  assert.ok(
    !laterRule.actions.includes(`(set-goal ${ir.phaseGoals.postImperial} 1)`),
  );
  assert.ok(
    laterRule.conditions.includes(`(goal ${ir.phaseGoals.postImperial} 1)`),
    "later post-Imperial markers wait for the selected goal",
  );
});

test("a post-Imperial prerequisite before the selected goal is diagnosed", () => {
  const project = projectWithPostImperialGoals();
  project.steps.unshift({ ...additionalMilestone, id: "premature-checkpoint" });

  const diagnostics = buildAdaptiveIR(project).diagnostics;
  assert.ok(
    diagnostics.some((diagnostic) =>
      diagnostic.code === "post-imperial-prerequisite-phase" &&
      diagnostic.path === "steps.0.phase",
    ),
    "prerequisites must be moved to Imperial, before the selected transition",
  );
});

test("README identifies strategy text as inspiration and reports the chosen milestone", () => {
  const project = projectWithPostImperialGoals();
  const milestone = project.steps.find(
    (step) => step.id === selectedMilestone.id,
  );
  assert.ok(milestone);
  milestone.label = "Maintain 40 arbalests and 10 trebuchets";

  const compiled = compileAdaptive(project);
  assert.ok(compiled.script, JSON.stringify(compiled.diagnostics));
  const readme = compiled.files["README.txt"];
  assert.match(readme, /Preset inspiration \(editable\):/);
  assert.match(
    readme,
    /Selected post-Imperial phase milestone: Maintain 40 arbalests and 10 trebuchets/,
  );
});
