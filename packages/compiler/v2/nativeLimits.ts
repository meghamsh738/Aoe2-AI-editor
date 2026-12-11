import type { AdaptiveNativeRule } from "./ir";
import type { Diagnostic } from "./model";

// DE counts each fact, action and nested logical operator as an element.
// https://airef.github.io/resources/articles/data-limits.html
const MAX_RULES = 10_000;
const MAX_ELEMENTS = 32;

export function validateNativeRuleLimits(rules: readonly AdaptiveNativeRule[]): Diagnostic[] {
  const active = rules.filter(rule => rule.enabled);
  const diagnostics: Diagnostic[] = [];
  if (active.length > MAX_RULES) {
    diagnostics.push({
      severity: "error", code: "native-rule-limit", path: "Project",
      message: `This project emits ${active.length} rules. DE supports up to ${MAX_RULES}. Reduce the number of enabled steps or responses.`,
    });
  }
  for (const rule of active) {
    const commands = [...rule.conditions, ...rule.actions];
    let elements = 0;
    for (const command of commands) {
      // Text arguments can contain parentheses without adding an element.
      const forms = command.replace(/"(?:[^"\\]|\\.)*"/g, "").match(/\(/g);
      elements += forms?.length ?? 0;
    }
    if (elements > MAX_ELEMENTS) {
      diagnostics.push({
        severity: "error", code: "native-rule-size", path: rule.source,
        message: `Rule ${rule.id} needs ${elements} elements. DE supports ${MAX_ELEMENTS} per rule. Simplify the actions or conditions for this rule.`,
      });
    }
  }
  return diagnostics;
}
