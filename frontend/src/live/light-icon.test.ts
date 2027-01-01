import assert from "node:assert/strict";
import { test } from "node:test";
import { kelvinToRgb } from "../devices.ts";
import type { HassEntity } from "../types.ts";
import { lightIconStyle, luminance } from "./light-icon.ts";

const light = (attributes: object) => ({ entity_id: "light.a", state: "on", attributes }) as HassEntity;
const background = (style: string) => /^background:rgb\((\d+),(\d+),(\d+)\);/.exec(style)!.slice(1).map(Number);

test("a lit light's icon takes the light's colour", () => {
  assert.deepEqual(background(lightIconStyle(light({ color_mode: "rgb", rgb_color: [0, 0, 255] }))), [0, 0, 255]);
  assert.deepEqual(background(lightIconStyle(light({ rgb_color: [300, -4, 12.6] }))), [255, 0, 13]);
});

test("a light in a white mode shows its white tone, not a colour left over from before", () => {
  const tone = (kelvin: number) => kelvinToRgb(kelvin).map((v) => Math.round(v * 255));
  assert.deepEqual(background(lightIconStyle(light({ color_mode: "color_temp", color_temp_kelvin: 2200, rgb_color: [0, 0, 255] }))), tone(2200));
  assert.deepEqual(background(lightIconStyle(light({ color_temp_kelvin: 6500 }))), tone(6500), "a colour temperature alone is enough");
  assert.equal(lightIconStyle(light({ color_mode: "brightness", rgb_color: [0, 0, 255] })), "");
});

test("without a usable colour the icon keeps the theme's warm tone", () => {
  for (const rgb_color of [undefined, null, [], [255, 0], "red", [Number.NaN, 0, 0]]) assert.equal(lightIconStyle(light({ rgb_color })), "");
});

test("the symbol stands out on every colour", () => {
  const steps = [0, 30, 70, 110, 150, 180, 210, 255];
  for (const r of steps)
    for (const g of steps)
      for (const b of steps) {
        const style = lightIconStyle(light({ color_mode: "rgb", rgb_color: [r, g, b] }));
        const [x, y] = [luminance([r, g, b]), luminance(style.includes("color:#fff;") ? [255, 255, 255] : [26, 18, 4])];
        const contrast = (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
        assert.ok(contrast >= 4, `${r},${g},${b}: ${contrast.toFixed(2)}`);
      }
  assert.match(lightIconStyle(light({ color_mode: "rgb", rgb_color: [0, 210, 0] })), /;color:#1a1204;/);
});
