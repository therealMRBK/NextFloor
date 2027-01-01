import assert from "node:assert/strict";
import { test } from "node:test";
import { EFFECT_WHITE, effectColor, effectMotion, playingEffect } from "./effect-looks.ts";
import { fixtureGlow, lightGlow, reportedColor } from "./kinds.ts";

const FIRE = [1, 0.44, 0.1];
const cyan = { color_mode: "rgbw", rgb_color: [0, 255, 255] };

test("an effect takes its colour from its name, not from the colour the light had before", () => {
  for (const effect of ["My Fire", "MyFire", "Campfire", "Fireplace", "Candlelight Dinner", "Ember Glow", "Kerzenlicht"]) assert.deepEqual(reportedColor({ ...cyan, effect }), FIRE, effect);
  assert.deepEqual(effectColor("Deep sea"), effectColor("blau"));
  assert.deepEqual(effectColor("Grün"), effectColor("Forest"));
  assert.deepEqual(effectColor("Blue-Red"), effectColor("Blue"), "the first colour in the name counts");
  for (const effect of ["Showdown", "France", "Scotland", "Glowfall", "Credo", "Weiß"]) assert.deepEqual(effectColor(effect), EFFECT_WHITE, effect);
});

test("no effect, a steady one and a plain pulse keep the light's own colour", () => {
  for (const effect of [undefined, null, "", "off", "None", "Solid", "effect_stop", "Breathe", "effect_pulse", "Atmen"]) assert.deepEqual(reportedColor({ ...cyan, effect }), [0, 1, 1], String(effect));
  assert.deepEqual(effectColor("Blue Pulse"), effectColor("Blue"));
});

test("the motion comes from the name too", () => {
  for (const effect of ["My Fire", "Candlelight", "Bad Lightning ", "Gewitter"]) assert.equal(effectMotion(effect), "flicker", effect);
  for (const effect of ["Rainbow Spin", "effect_colorloop", "Fireworks", "Regenbogen"]) assert.equal(effectMotion(effect), "rainbow", effect);
  for (const effect of ["effect_pulse", "Breathe", "Heartbeat"]) assert.equal(effectMotion(effect), "pulse", effect);
  for (const effect of [undefined, "", "off", "effect_stop", "Ocean", "Showdown", "Firefly"]) assert.equal(effectMotion(effect), undefined, String(effect));
});

test("an effect mapped by hand keeps the colour the light reports, for a lamp and a fixture", () => {
  const st = { entity_id: "light.a", state: "on", attributes: { ...cyan, effect: "My Fire" } } as never;
  assert.deepEqual(lightGlow(st)?.color, FIRE);
  assert.deepEqual(lightGlow(st, undefined, { "My Fire": "pulse" })?.color, [0, 1, 1]);
  assert.deepEqual(fixtureGlow(st, [], undefined, { "My Fire": "pulse" })?.color, [0, 1, 1]);
  assert.deepEqual(fixtureGlow(st, [], undefined, { Ocean: "pulse" })?.color, FIRE);
});

test("an effect plays only on a lit light, and one that holds the colour is none", () => {
  const light = (state: string, effect: unknown) => playingEffect({ entity_id: "light.a", state, attributes: { effect } } as never);
  assert.equal(light("on", "My Fire"), "My Fire");
  assert.equal(light("on", "Breathe"), "Breathe");
  for (const none of ["off", "None", "Solid", "", null, undefined]) assert.equal(light("on", none), null);
  assert.equal(light("off", "My Fire"), null);
});
