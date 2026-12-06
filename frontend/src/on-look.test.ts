import assert from "node:assert/strict";
import { test } from "node:test";
import { FURNITURE_SIZE, type Furniture } from "./model.ts";
import { hexColor, isDarkColor, pinEffect, stateLook, TINT_PULSE_SECONDS, tintPulse } from "./on-look.ts";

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

// a double bed as the catalogue places it, with an occupancy sensor per side
const [w, d, h] = FURNITURE_SIZE.bed;
const bed = (extra: Partial<Furniture> = {}): Furniture => ({ id: "bed", type: "bed", x: 2, z: 2, rotation: 90, w, d, h, variant: null, state_entity: "binary_sensor.bed_left", ...extra });
const amber = { color: [1, 0.71, 0.28] as [number, number, number], level: 0.85 };

test("an item with a state keeps its glowing plate unless a colour or effect of its own is set", () => {
  const look = stateLook(bed(), [{ part: "all", ...amber }]);
  assert.equal(look?.tint, undefined);
  assert.deepEqual(look?.faces?.map((f) => f.part), ["all"]);
  assert.equal(stateLook(bed(), []), null);
});

test("one state entity with an own colour or effect tints the whole item", () => {
  assert.equal(stateLook(bed({ on_color: "#3b82f6" }), [{ part: "all", ...amber }])?.tint, true);
  const pulsing = stateLook(bed({ on_effect: "pulse" }), [{ part: "all", ...amber }]);
  assert.equal(pulsing?.tint, true);
  assert.equal(pulsing?.effect, "pulse");
});

test("a double bed with two entities and only the left side on keeps the plate on that half (no stripes)", () => {
  const twin = bed({ state_entity2: "binary_sensor.bed_right", on_color: "#3b82f6" });
  const look = stateLook(twin, [{ part: "left", ...amber }]);
  assert.equal(look?.tint, undefined);
  assert.deepEqual(look?.faces?.map((f) => f.part), ["left"]);
  assert.equal(stateLook(twin, [{ part: "left", ...amber }, { part: "right", ...amber }])?.tint, undefined);
});

test("a pulsing tint goes all the way: from the item's own colours to the full tint and back", () => {
  assert.equal(tintPulse(0), 0);
  assert.ok(Math.abs(tintPulse(TINT_PULSE_SECONDS / 2) - 1) < 1e-9);
  assert.ok(Math.abs(tintPulse(TINT_PULSE_SECONDS)) < 1e-9);
  assert.ok(tintPulse(TINT_PULSE_SECONDS / 4) > 0.4 && tintPulse(TINT_PULSE_SECONDS / 4) < 0.6);
});
