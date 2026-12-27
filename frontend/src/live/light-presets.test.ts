import assert from "node:assert/strict";
import { test } from "node:test";
import type { LightPreset } from "../model.ts";
import type { HassEntity } from "../types.ts";
import { lightPresetButtons } from "./light-presets.ts";

const light = (attributes: Record<string, unknown>) => ({ entity_id: "light.a", state: "on", attributes }) as unknown as HassEntity;
const colour = light({ supported_color_modes: ["hs"] });
const both = light({ supported_color_modes: ["color_temp", "rgb"], min_color_temp_kelvin: 2700, max_color_temp_kelvin: 5000, effect_list: ["Fire", "Candle"] });
const white = light({ supported_color_modes: ["color_temp"], min_color_temp_kelvin: 2700, max_color_temp_kelvin: 5000 });
const own: LightPreset[] = [{ id: "1", kelvin: 3000 }, { id: "2", kelvin: 6000 }, { id: "3", color: "#ff8000" }, { id: "4", effect: "Fire" }];
const data = (st: HassEntity, list?: LightPreset[]) => lightPresetButtons(st, list).map((b) => b.data);

test("without an own list a colour light offers the built-in colours and a white light none", () => {
  const builtIn = [[255, 181, 71], [255, 236, 210], [55, 224, 255], [91, 124, 255], [255, 95, 210], [120, 255, 150]].map((rgb_color) => ({ rgb_color }));
  assert.deepEqual(data(colour), builtIn);
  assert.deepEqual(data(colour, []), builtIn);
  assert.deepEqual(data(white), []);
});

test("an own list replaces them, and a light only gets what it can do", () => {
  assert.deepEqual(data(both, own), [{ color_temp_kelvin: 3000 }, { rgb_color: [255, 128, 0] }, { effect: "Fire" }]);
  assert.deepEqual(data(white, own), [{ color_temp_kelvin: 3000 }]);
  assert.deepEqual(data(colour, own), [{ color_temp_kelvin: 3000 }, { color_temp_kelvin: 6000 }, { rgb_color: [255, 128, 0] }]);
  assert.deepEqual(data(light({ supported_color_modes: ["brightness"] }), own), []);
});

test("white tones and effects are named on their button, a colour shows itself", () => {
  assert.deepEqual(lightPresetButtons(both, own).map((b) => b.text), ["3000 K", "", "Fire"]);
});
