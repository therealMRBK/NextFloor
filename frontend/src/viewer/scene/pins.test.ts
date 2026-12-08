import assert from "node:assert/strict";
import { test } from "node:test";
import { pinReadout } from "./pins.ts";

test("a pin writes its power when it has one, else its temperature (#289)", () => {
  assert.equal(pinReadout({ power: 85, powerText: "85 W", tempText: "21 °C" }), "85 W");
  assert.equal(pinReadout({ power: 0.4, tempText: "21 °C" }), "21 °C");
  assert.equal(pinReadout({ power: null, tempText: "21 °C" }), "21 °C");
  assert.equal(pinReadout({}), "");
  assert.equal(pinReadout({ tempText: "21 °C", text: "21 °C" }), "", "not twice");
});
