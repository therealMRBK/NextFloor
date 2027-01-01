import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyBuilding, normalizeBuilding, type Building, type LightPreset } from "../model.ts";
import type { HassEntity } from "../types.ts";
import { lightPresetButtons, presetKind } from "./light-presets.ts";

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

test("a tone just outside the range of a light is offered as the limit itself, one further out is not", () => {
  const bulb = light({ supported_color_modes: ["color_temp"], min_color_temp_kelvin: 2702, max_color_temp_kelvin: 6493 });
  const list: LightPreset[] = [{ id: "1", kelvin: 2700 }, { id: "2", kelvin: 6500 }, { id: "3", kelvin: 2600 }, { id: "4", kelvin: 7000 }];
  assert.deepEqual(data(bulb, list), [{ color_temp_kelvin: 2702 }, { color_temp_kelvin: 6493 }]);
  assert.deepEqual(lightPresetButtons(bulb, list).map((b) => b.text), ["2702 K", "6493 K"]);
});

test("an RGBWW light whose range is not published gets white tones as a colour, which Home Assistant mixes within any range", () => {
  const list: LightPreset[] = [2000, 2700, 6500].map((kelvin) => ({ id: String(kelvin), kelvin }));
  // Home Assistant leaves the limits out for a light without a color_temp mode, or has only one of them
  for (const limits of [{}, { min_color_temp_kelvin: null, max_color_temp_kelvin: null }, { min_color_temp_kelvin: 2700 }]) {
    const buttons = lightPresetButtons(light({ supported_color_modes: ["rgbww"], ...limits }), list);
    assert.deepEqual(buttons.map((b) => b.text), ["2000 K", "2700 K", "6500 K"]);
    for (const b of buttons) {
      assert.deepEqual(Object.keys(b.data), ["rgb_color"]);
      const rgb = b.data.rgb_color as number[];
      assert.ok(rgb.length === 3 && rgb.every((v) => Number.isInteger(v) && v >= 0 && v <= 255), b.text);
      assert.equal(b.swatch, `rgb(${rgb.join(", ")})`);
    }
  }
});

test("an RGBWW light with a published range gets white tones within it", () => {
  const list: LightPreset[] = [1000, 2000, 2700, 6500, 12000].map((kelvin) => ({ id: String(kelvin), kelvin }));
  assert.deepEqual(data(light({ supported_color_modes: ["rgbww"], min_color_temp_kelvin: 2700, max_color_temp_kelvin: 5000 }), list), [{ color_temp_kelvin: 2700 }]);
  assert.deepEqual(data(light({ supported_color_modes: ["color_temp", "rgbww"], min_color_temp_kelvin: 2700, max_color_temp_kelvin: 5000 }), list), [{ color_temp_kelvin: 2700 }]);
  assert.deepEqual(data(colour, list).map((d) => d.color_temp_kelvin), [1000, 2000, 2700, 6500, 12000]);
});

test("an effect without a name does not count: alone it leaves the built-in colours, beside others it is left out", () => {
  for (const effect of ["", "  "]) {
    assert.equal(data(both, [{ id: "1", effect }]).length, 6);
    assert.deepEqual(data(both, [{ id: "1", effect }, { id: "2", kelvin: 3000 }]), [{ color_temp_kelvin: 3000 }]);
  }
});

test("a row with two kinds is the same one in the editor and in the room panel", () => {
  const row: LightPreset = { id: "1", color: "#ff8000", kelvin: 3000 };
  assert.equal(presetKind(row), "kelvin");
  assert.deepEqual(data(both, [row]), [{ color_temp_kelvin: 3000 }]);
});

const loaded = (light_presets: unknown) => {
  const b = structuredClone(emptyBuilding()) as Building;
  (b.settings as unknown as Record<string, unknown>).light_presets = light_presets;
  return normalizeBuilding(b).settings;
};

test("a loaded or imported plan with malformed presets keeps what is usable, and the room panel draws it", () => {
  // no list at all: the key goes, so the plan can be saved again
  for (const bad of [null, "warm", 42, { id: "a", kelvin: 3000 }, [], [{ id: "bad", effect: 42 }], [null, "x", ["y"], { id: "a" }, { id: "b", color: "red" }, { id: "c", kelvin: "3000" }, { id: "d", kelvin: 50 }, { id: "e", effect: "x".repeat(256) }]]) {
    const settings = loaded(bad);
    assert.ok(!("light_presets" in settings), JSON.stringify(bad));
    assert.equal(data(both, settings.light_presets).length, 6);
  }
  const mixed = loaded([{ id: "bad", effect: 42 }, { id: "a", color: "#ff8000", effect: 42 }, { id: "b", color: "#ff8000", kelvin: 3000.4 }, { id: "c", effect: "" }, { id: "c", effect: "Fire" }, { kelvin: 4000 }]).light_presets!;
  assert.deepEqual(mixed.map(({ id: _, ...rest }) => rest), [{ color: "#ff8000" }, { kelvin: 3000 }, { effect: "" }, { effect: "Fire" }, { kelvin: 4000 }]);
  assert.ok(mixed.every((p) => typeof p.id === "string" && p.id) && new Set(mixed.map((p) => p.id)).size === mixed.length);
  assert.deepEqual(data(both, mixed), [{ rgb_color: [255, 128, 0] }, { color_temp_kelvin: 3000 }, { effect: "Fire" }, { color_temp_kelvin: 4000 }]);
  assert.equal(loaded(Array.from({ length: 25 }, (_, i) => ({ id: `p${i}`, kelvin: 3000 }))).light_presets!.length, 20);
});

test("a valid list is loaded unchanged, and a plan without one stays without", () => {
  assert.deepEqual(loaded(own).light_presets, own);
  assert.ok(!("light_presets" in normalizeBuilding(emptyBuilding()).settings));
});

test("the preset the light shines in is marked, and while an effect plays only the effect", () => {
  const marked = (attributes: Record<string, unknown>, state = "on") =>
    lightPresetButtons({ ...both, state, attributes: { ...both.attributes, ...attributes } } as HassEntity, own).filter((b) => b.active).map((b) => b.label);
  const orange = { color_mode: "rgb", rgb_color: [255, 130, 4] };
  assert.deepEqual(marked(orange), ["rgb(255, 128, 0)"]);
  assert.deepEqual(marked({ ...orange, effect: "off" }), ["rgb(255, 128, 0)"]);
  assert.deepEqual(marked({ ...orange, effect: "Fire" }), ["Fire"]);
  assert.deepEqual(marked({ ...orange, effect: "Candle" }), []);
  // in a white tone the light reports a colour too; lights round their tones
  assert.deepEqual(marked({ color_mode: "color_temp", color_temp_kelvin: 3003, rgb_color: [255, 128, 0] }), ["3000 K"]);
  assert.deepEqual(marked({ color_mode: "color_temp", color_temp_kelvin: 3003, effect: "Fire" }), ["Fire"]);
  assert.deepEqual(marked(orange, "off"), []);
  assert.deepEqual(marked({}), []);
});
