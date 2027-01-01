import assert from "node:assert/strict";
import test from "node:test";
import { laundryInPlan } from "../components/view3d/live-inputs.ts";
import type { Building } from "../model.ts";
import type { HomeAssistant } from "../types.ts";
import { laundryGroups, readLaundry, type LaundryInput, type LaundryMachine } from "./live-laundry.ts";

test("machines that stand together share a sign, the upper one first", () => {
  const at = (id: string, mx: number, y: number, floorId = "ground") => ({ id, mx, mz: 0, y, floorId }) as LaundryMachine;
  const groups = laundryGroups([at("washer", 1, 0.4), at("far", 5, 0.4), at("dryer", 1, 1.3), at("upstairs", 1, 0.4, "first")]);
  assert.deepEqual(groups.map((g) => g.map((m) => m.id)), [["dryer", "washer"], ["far"], ["upstairs"]]);
});

test("an own model of a tower holds a washer below and a dryer above; without the field nothing shows", () => {
  const states = Object.fromEntries([["sensor.washer_state", "rinse"], ["sensor.dryer_state", "drying"]].map(([entity_id, state]) => [entity_id, { entity_id, state, attributes: {} }]));
  const hass = { states, entities: {} } as unknown as HomeAssistant;
  const tower = { id: "t", type: "own_model", laundry_sign: "sign", laundry_second: "sensor.dryer_state" };
  const plan = (piece: object) => ({ floors: [{ id: "ground", furniture: [piece] }] }) as unknown as Building;
  const links = new Map([["t", { entity: "sensor.washer_state", power: null }]]) as unknown as Parameters<typeof laundryInPlan>[2];
  const list = laundryInPlan(hass, plan(tower), links);
  assert.deepEqual(readLaundry(hass, list).machines.map((m) => [m.half, m.dryer, m.now.stage, m.door, m.sign]), [[0, false, "rinse", false, true], [1, true, "dry", false, true]]);
  assert.deepEqual(laundryInPlan(hass, plan({ ...tower, laundry_sign: null }), links), []);
});

test("the time left counts down with the clock, without a new state, and a machine not heard for 15 minutes stops showing", () => {
  const start = Date.parse("2026-12-30T12:00:00Z");
  const entity = (entity_id: string, state: string, attributes: object = {}) => [entity_id, { entity_id, state, attributes }] as const;
  const states = Object.fromEntries([
    entity("sensor.washer_machine_state", "run"),
    entity("sensor.washer_completion_time", "2026-12-30T12:25:00Z", { device_class: "timestamp" }),
    entity("sensor.washer_last_seen", "2026-12-30T11:55:00Z", { device_class: "timestamp" }),
  ]);
  const hass = { states, entities: Object.fromEntries(Object.keys(states).map((entity_id) => [entity_id, { entity_id, device_id: "w" }])) } as unknown as HomeAssistant;
  const list = [{ id: "w", entity: "sensor.washer_machine_state", draws: false }] as LaundryInput[];
  const after = (minutes: number) => readLaundry(hass, list, start + minutes * 60_000);
  assert.deepEqual([0, 5, 9].map((m) => after(m).machines[0].time), ["25 min", "20 min", "16 min"]);
  assert.equal(after(0).running, true, "it is read again as time goes by");
  assert.deepEqual(after(11), { machines: [], running: false });
  states["sensor.washer_machine_state"] = { entity_id: "sensor.washer_machine_state", state: "stop", attributes: {} };
  assert.equal(after(0).running, false, "nothing changes with the clock while it stands still");
});

test("the lower machine of a tower runs by its own power sensor alone; the upper one does not take it over", () => {
  const states = Object.fromEntries([["sensor.washer_power", "380"], ["sensor.dryer_state", "off"]].map(([entity_id, state]) => [entity_id, { entity_id, state, attributes: entity_id.endsWith("power") ? { unit_of_measurement: "W", device_class: "power" } : {} }]));
  const hass = { states, entities: {} } as unknown as HomeAssistant;
  const building = { floors: [{ id: "ground", furniture: [{ id: "t", type: "own_model", laundry_sign: "sign", laundry_second: "sensor.dryer_state" }] }] } as unknown as Building;
  const links = new Map([["t", { entity: null, power: "sensor.washer_power" }]]) as unknown as Parameters<typeof laundryInPlan>[2];
  const list = laundryInPlan(hass, building, links);
  assert.deepEqual(list.map((m) => [m.half, m.draws]), [[0, true], [1, false]]);
  assert.deepEqual(readLaundry(hass, list).machines.filter((m) => m.now.stage === "run").map((m) => m.half), [0]);
});
