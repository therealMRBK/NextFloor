import assert from "node:assert/strict";
import { test } from "node:test";
import { pinReadout, pinStateText } from "./pins.ts";

test("a pin writes its power when it has one, else its temperature (#289)", () => {
  assert.equal(pinReadout({ power: 85, powerText: "85 W", tempText: "21 °C" }), "85 W");
  assert.equal(pinReadout({ power: 0.4, tempText: "21 °C" }), "21 °C");
  assert.equal(pinReadout({ power: null, tempText: "21 °C" }), "21 °C");
  assert.equal(pinReadout({}), "");
  assert.equal(pinReadout({ tempText: "21 °C", text: "21 °C" }), "", "not twice");
});

test("full device pin does not repeat the watt badge in its state text (#405)", () => {
  const marker = { text: "On · 262 W", power: 262, powerText: "262 W" };
  assert.equal(pinStateText(marker, pinReadout(marker)), "On");
  assert.equal(pinStateText({ ...marker, text: "262 W · €0.42" }, "262 W"), "€0.42");
  assert.equal(pinStateText({ ...marker, text: "On · 1262 W" }, "262 W"), "On · 1262 W");
  assert.equal(pinStateText({ ...marker, look: "pill" }, "262 W"), "On · 262 W");
  assert.equal(pinStateText({ ...marker, power: null }, ""), "On · 262 W");
});
