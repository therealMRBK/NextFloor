import assert from "node:assert/strict";
import { test } from "node:test";
import { lightIconStyle } from "./light-icon.ts";

test("a lit light's icon takes the light's colour, with a symbol that stays readable", () => {
  assert.match(lightIconStyle([0, 0, 255]), /^background:rgb\(0,0,255\);color:#fff;/);
  assert.match(lightIconStyle([255, 236, 210]), /^background:rgb\(255,236,210\);color:#1a1204;/);
  assert.match(lightIconStyle([300, -4, 12.6]), /^background:rgb\(255,0,13\);/);
});

test("without a usable colour the icon keeps the theme's warm tone", () => {
  for (const rgb of [undefined, null, [], [255, 0], ["255", "0", "0"], "red", [Number.NaN, 0, 0]]) assert.equal(lightIconStyle(rgb), "");
});
