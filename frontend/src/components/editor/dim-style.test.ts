import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// Dimension labels live in the shadow DOM, so a Home Assistant theme can only reach them through custom properties (#318).
test("every .nf-dim rule takes weight and outline width from theme variables with today's values as fallback", () => {
  const src = readFileSync(new URL("./styles.ts", import.meta.url), "utf8");
  const rules = src.match(/\.nf-dim \{[^}]*\}/g) ?? [];
  assert.equal(rules.length, 2);
  for (const r of rules) {
    assert.match(r, /font-weight: var\(--nf-dim-weight, 600\);/);
    assert.match(r, /stroke-width: var\(--nf-dim-stroke, 3px\);/);
  }
});
