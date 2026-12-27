import assert from "node:assert/strict";
import { test } from "node:test";
import { kelvinText, showKelvin } from "./kelvin-output.ts";

test("a light's colour temperature reads in whole kelvin, and nothing while it shows a colour", () => {
  assert.equal(kelvinText(2702.7), "2703 K");
  assert.equal(kelvinText(null), "");
  assert.equal(kelvinText(undefined), "");
});

test("the number follows the slider while it moves", () => {
  const output = { value: "2700 K" };
  showKelvin({ target: { value: "3150", nextElementSibling: output } } as unknown as Event);
  assert.equal(output.value, "3150 K");
});
