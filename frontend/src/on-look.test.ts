import assert from "node:assert/strict";
import { test } from "node:test";
import { hexColor, isDarkColor, partOf, pinEffect, TINT_PULSE_SECONDS, tintPulse } from "./on-look.ts";

test("an own colour is read from #rrggbb, anything else is none", () => {
  assert.deepEqual(hexColor("#ff0000"), [1, 0, 0]);
  assert.deepEqual(hexColor("3b82f6")?.map((c) => Math.round(c * 255)), [59, 130, 246]);
  assert.equal(hexColor(null), null);
  assert.equal(hexColor("red"), null);
});

test("a pin runs only the animations it can draw itself", () => {
  assert.equal(pinEffect("pulse"), "pulse");
  assert.equal(pinEffect("rainbow"), "rainbow");
  assert.equal(pinEffect("my_plugin_sparkle"), undefined);
  assert.equal(pinEffect(null), undefined);
});

test("light text goes on dark colours only", () => {
  assert.equal(isDarkColor([0.1, 0.15, 0.6]), true);
  assert.equal(isDarkColor([1, 0.71, 0.28]), false);
});

test("a point of an item belongs to its left or right half and to its bottom or top", () => {
  assert.deepEqual(partOf({ x: -0.3, y: 0.2 }, 1.6), { side: "left", level: "bottom" });
  assert.deepEqual(partOf({ x: 0.3, y: 1.2 }, 1.6), { side: "right", level: "top" });
});

test("a pulsing tint goes all the way: from the item's own colours to the full tint and back", () => {
  assert.equal(tintPulse(0), 0);
  assert.ok(Math.abs(tintPulse(TINT_PULSE_SECONDS / 2) - 1) < 1e-9);
  assert.ok(Math.abs(tintPulse(TINT_PULSE_SECONDS)) < 1e-9);
  assert.ok(tintPulse(TINT_PULSE_SECONDS / 4) > 0.4 && tintPulse(TINT_PULSE_SECONDS / 4) < 0.6);
});
