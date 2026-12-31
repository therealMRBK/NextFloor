import assert from "node:assert/strict";
import test from "node:test";
import type { Building } from "../model.ts";
import type { HassEntity, HomeAssistant } from "../types.ts";
import { thermostatFace, thermostatsInPlan } from "./thermostat.ts";

const climate = (state: string, attributes: object) => ({ entity_id: "climate.hall", state, attributes }) as HassEntity;

test("a thermostat that heats glows and shows its target in the heating colour", () => {
  const face = thermostatFace(climate("heat", { hvac_action: "heating", current_temperature: 20.4, temperature: 21, current_humidity: 45 }));
  assert.deepEqual(face, { now: 20.4, humidity: 45, targets: [{ value: 21, tone: "heat" }], word: "heating", tone: "heat", running: true });
});

test("a range shows both ends; at rest nothing glows", () => {
  const face = thermostatFace(climate("heat_cool", { hvac_action: "idle", current_temperature: 22, temperature: null, target_temp_low: 20, target_temp_high: 24 }));
  assert.deepEqual(face.targets, [{ value: 20, tone: "heat" }, { value: 24, tone: "cool" }]);
  assert.equal(face.word, "auto");
  assert.equal(face.running, false);
  assert.equal(face.humidity, null);
});

test("switched off it shows no target, without data only that", () => {
  assert.deepEqual(thermostatFace(climate("off", { temperature: 21, current_temperature: 19 })).targets, []);
  assert.equal(thermostatFace(climate("unavailable", { temperature: 21 })).word, "nodata");
  assert.equal(thermostatFace(undefined).now, null);
});

test("the fan alone is no heating or cooling", () => {
  const face = thermostatFace(climate("cool", { hvac_action: "fan", current_temperature: 23, temperature: 22 }));
  assert.equal(face.word, "fan");
  assert.equal(face.running, false);
});

test("an own model counts before it has loaded, so that its display appears with it", () => {
  const building = {
    settings: { thermostat_display: true },
    floors: [{ id: "eg", furniture: [{ id: "own", type: "own_model", mesh: "my_thermostat" }, { id: "none", type: "own_model", mesh: null }] }],
  } as unknown as Building;
  const hass = { states: { "climate.hall": climate("heat", { current_temperature: 20 }) } } as unknown as HomeAssistant;
  const links = new Map([["own", { entity: "climate.hall" }], ["none", { entity: "climate.hall" }]]);
  assert.deepEqual(thermostatsInPlan(hass, building, links).map((t) => t.furnitureId), ["own"]);
});

test("the mode decides: what is left over from another mode does not show", () => {
  const off = thermostatFace(climate("off", { hvac_action: "heating", temperature: 21, target_temp_low: 20, target_temp_high: 24 }));
  assert.deepEqual([off.word, off.running, off.tone, off.targets], ["off", false, "idle", []]);
  const all = { temperature: 21, target_temp_low: 19, target_temp_high: 25 };
  const values = (state: string, attributes: object = all) => thermostatFace(climate(state, attributes)).targets.map((t) => t.value);
  assert.deepEqual(values("heat"), [21]);
  assert.deepEqual(values("cool"), [21]);
  assert.deepEqual(values("heat_cool"), [19, 25]);
  assert.deepEqual(values("heat_cool", { temperature: 21, target_temp_low: null, target_temp_high: null }), [21]);
  assert.deepEqual(values("heat", { temperature: null, target_temp_low: 19, target_temp_high: 25 }), [19]);
  assert.deepEqual(values("cool", { temperature: null, target_temp_low: 19, target_temp_high: 25 }), [25]);
  assert.deepEqual(values("fan_only"), []);
  assert.equal(thermostatFace(climate("heat", { hvac_action: "cooling" })).word, "heat");
  assert.equal(thermostatFace(climate("cool", { hvac_action: "heating" })).running, false);
  assert.equal(thermostatFace(climate("heat", { hvac_action: "defrosting" })).word, "defrosting");
});

test("a mode without a word of its own shows its name", () => {
  const face = thermostatFace(climate("emergency_heat", { hvac_action: "idle", temperature: 21 }));
  assert.deepEqual([face.word, face.mode, face.targets], ["other", "EMERGENCY HEAT", [{ value: 21, tone: "plain" }]]);
  assert.equal(thermostatFace(climate("emergency_heat", { hvac_action: "heating" })).word, "heating");
});
