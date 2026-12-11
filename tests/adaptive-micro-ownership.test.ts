import assert from "node:assert/strict";
import { test } from "node:test";
import { buildAdaptiveIR } from "../packages/compiler/v2/ir";
import { createPreset } from "../packages/compiler/v2/presets";

test("disabling custom micro leaves ordinary native army control enabled", () => {
  const project = createPreset("britons");
  for (const module of Object.values(project.micro)) {
    if (typeof module === "object" && "enabled" in module)
      module.enabled = false;
  }

  const ir = buildAdaptiveIR(project);
  const setup = ir.rules.find((rule) => rule.id === "v2-setup");
  assert.ok(setup);
  assert.ok(
    !setup.actions.some((action) =>
      action.includes("sn-number-attack-groups") ||
      action.includes("sn-disable-defend-groups"),
    ),
    "the compiler must not turn off native attack or defense groups globally",
  );
  assert.deepEqual(ir.microOwners, {});
  assert.ok(
    !ir.rules.some((rule) => rule.id.startsWith("micro-")),
    "disabled modules must not claim units or issue custom orders",
  );
  assert.ok(
    ir.rules.some((rule) => rule.id === "step-feudal-archers-request"),
    "the authored army build remains active under ordinary strategy rules",
  );
});
