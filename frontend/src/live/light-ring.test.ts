import assert from "node:assert/strict";
import test from "node:test";
import type { HassEntity } from "../types.ts";
import { lightRing } from "./light-ring.ts";

const light = (attributes: object, state = "on") => ({ entity_id: "light.a", state, attributes }) as HassEntity;

test("a colour light starts with two white tones, then the colours", () => {
  const ring = lightRing(light({ color_mode: "color_temp", color_temp_kelvin: 2702, rgb_color: [255, 167, 87], min_color_temp_kelvin: 2000, max_color_temp_kelvin: 6535 }), { color: true, temp: true });
  assert.deepEqual(ring.map((d) => d.text), ["2700", "3000", "", "", "", "", "", ""]);
  assert.deepEqual(ring.filter((d) => d.active).map((d) => d.text), ["2700"]);
  assert.deepEqual(ring[1].data, { color_temp_kelvin: 3000 });
});

test("a light with colours alone gets the white tones too, mixed by Home Assistant", () => {
  const ring = lightRing(light({ color_mode: "rgb", rgb_color: [255, 70, 70] }), { color: true, temp: false });
  assert.deepEqual(ring[0].data, { color_temp_kelvin: 2700 });
  assert.deepEqual(ring.filter((d) => d.active).map((d) => d.data), [{ rgb_color: [255, 70, 70] }]);
});

test("only white tones the light can reach are offered", () => {
  const ring = lightRing(light({ min_color_temp_kelvin: 2702, max_color_temp_kelvin: 5000 }), { color: false, temp: true });
  assert.deepEqual(ring.map((d) => d.text), ["2700", "3200", "4000", "5000"]);
});

test("nothing is marked while the light is off, and a plain dimmer has no dots", () => {
  assert.ok(lightRing(light({ rgb_color: null }, "off"), { color: true, temp: true }).every((d) => !d.active));
  assert.deepEqual(lightRing(light({}), { color: false, temp: false }), []);
});
