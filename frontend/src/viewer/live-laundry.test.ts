import assert from "node:assert/strict";
import test from "node:test";
import { laundryInPlan } from "../components/view3d/live-inputs.ts";
import type { Building } from "../model.ts";
import type { HomeAssistant } from "../types.ts";
import { laundryGroups, type LaundryMachine } from "./live-laundry.ts";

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
  assert.deepEqual(list.map((m) => [m.half, m.dryer, m.now.stage, m.door, m.sign]), [[0, false, "rinse", false, true], [1, true, "dry", false, true]]);
  assert.deepEqual(laundryInPlan(hass, plan({ ...tower, laundry_sign: null }), links), []);
});
