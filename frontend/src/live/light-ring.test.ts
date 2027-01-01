import assert from "node:assert/strict";
import test from "node:test";
import type { HassEntity } from "../types.ts";
import { lightRing, mixedWhite } from "./light-ring.ts";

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

test("a light with colours alone marks the white tone by the colour Home Assistant mixed for it", () => {
  assert.deepEqual(mixedWhite(2700), [255, 167, 87]);
  assert.deepEqual(mixedWhite(3000), [255, 177, 110]);
  const marked = (rgb_color: number[]) => lightRing(light({ color_mode: "rgb", rgb_color }), { color: true, temp: false }).filter((d) => d.active).map((d) => d.label);
  assert.deepEqual(marked([255, 167, 87]), ["2700 K"]);
  assert.deepEqual(marked([255, 177, 110]), ["3000 K"]);
  assert.deepEqual(marked([255, 168, 89]), ["2700 K"], "rounded on its way through another colour mode");
  assert.deepEqual(marked([255, 140, 40]), []);
});

test("a light with extra white channels marks its white tone also while dimmed", () => {
  const marked = (rgb_color: number[], brightness: number) =>
    lightRing(light({ color_mode: "rgbww", supported_color_modes: ["rgbww"], rgb_color, brightness }), { color: true, temp: false }).filter((d) => d.active).map((d) => d.label);
  // what Home Assistant reports for 2700 K and 3000 K on a light with a range of 2000 to 6535 K
  assert.deepEqual(marked([80, 52, 27], 128), ["2700 K"]);
  assert.deepEqual(marked([66, 46, 29], 128), ["3000 K"]);
  assert.deepEqual(marked([3, 2, 1], 5), [], "too dim to tell the two apart");
  assert.deepEqual(marked([0, 0, 0], 0), []);
  assert.deepEqual(marked([255, 70, 70], 255), ["RGB 255, 70, 70"]);
});

test("a light with extra white channels alone is sent its white tones as a colour", () => {
  // off, Home Assistant knows no brightness to mix the white channels with; on, the tone could lie outside the range it does not publish
  for (const state of ["off", "on"]) {
    const ring = lightRing(light({ supported_color_modes: ["rgbww"], brightness: state === "on" ? 128 : null }, state), { color: true, temp: false });
    assert.deepEqual(ring.slice(0, 2).map((d) => [d.label, d.data]), [["2700 K", { rgb_color: [255, 167, 87] }], ["3000 K", { rgb_color: [255, 177, 110] }]]);
  }
  const native = lightRing(light({ supported_color_modes: ["color_temp", "rgbww"], min_color_temp_kelvin: 2000, max_color_temp_kelvin: 6535 }, "off"), { color: true, temp: true });
  assert.deepEqual(native[0].data, { color_temp_kelvin: 2700 });
  assert.deepEqual(lightRing(light({ supported_color_modes: ["hs"] }, "off"), { color: true, temp: false })[0].data, { color_temp_kelvin: 2700 });
});

test("a light is only sent white tones it can reach", () => {
  const tones = (min: number, max: number, color = false) =>
    lightRing(light({ min_color_temp_kelvin: min, max_color_temp_kelvin: max }), { color, temp: true }).flatMap((d) => (d.text ? [[d.text, d.data.color_temp_kelvin]] : []));
  assert.deepEqual(tones(2725, 5000), [["2725", 2725], ["3200", 3200], ["4000", 4000], ["5000", 5000]], "just below the range: the limit itself");
  assert.deepEqual(tones(2800, 4990), [["3200", 3200], ["4000", 4000], ["4990", 4990]]);
  assert.deepEqual(tones(2725, 6500, true), [["2725", 2725], ["3000", 3000]]);
});

test("the tone at the light's limit is marked while the light shows it", () => {
  const ring = lightRing(light({ color_mode: "color_temp", color_temp_kelvin: 2725, min_color_temp_kelvin: 2725, max_color_temp_kelvin: 6500 }), { color: true, temp: true });
  assert.deepEqual(ring.filter((d) => d.active).map((d) => d.data), [{ color_temp_kelvin: 2725 }]);
});

test("nothing is marked while the light is off, and a plain dimmer has no dots", () => {
  assert.ok(lightRing(light({ rgb_color: null }, "off"), { color: true, temp: true }).every((d) => !d.active));
  assert.deepEqual(lightRing(light({}), { color: false, temp: false }), []);
});
