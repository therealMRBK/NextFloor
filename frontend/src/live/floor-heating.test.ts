import assert from "node:assert/strict";
import { test } from "node:test";
import { entity } from "../entities/fixtures.ts";
import type { HassEntity } from "../types.ts";
import { FLOOR_HEATING_MORE_MAX, floorHeatingEntities, floorHeatingFields, floorHeats } from "./floor-heating.ts";

const states = (...list: HassEntity[]) => Object.fromEntries(list.map((s) => [s.entity_id, s]));

test("one floor heating entity: a thermostat while it heats, a valve while open, a switch while on", () => {
  assert.equal(floorHeats(states(entity("climate.floor", "heat", { hvac_action: "heating" })), { floor_heating: "climate.floor" }), true);
  assert.equal(floorHeats(states(entity("climate.floor", "heat", { hvac_action: "idle" })), { floor_heating: "climate.floor" }), false);
  assert.equal(floorHeats(states(entity("valve.floor", "open")), { floor_heating: "valve.floor" }), true);
  assert.equal(floorHeats(states(entity("switch.floor", "on")), { floor_heating: "switch.floor" }), true);
  assert.equal(floorHeats(states(entity("switch.floor", "off")), { floor_heating: "switch.floor" }), false);
});

test("several heating circuits: the floor glows while any of them heats", () => {
  const room = { floor_heating: "climate.living_a", floor_heating_more: ["climate.living_b", "climate.living_c"] };
  const idle = (id: string) => entity(id, "heat", { hvac_action: "idle" });
  const heating = (id: string) => entity(id, "heat", { hvac_action: "heating" });
  assert.equal(floorHeats(states(idle("climate.living_a"), idle("climate.living_b"), heating("climate.living_c")), room), true, "only the last circuit heats");
  assert.equal(floorHeats(states(heating("climate.living_a"), idle("climate.living_b"), idle("climate.living_c")), room), true, "only the first circuit heats");
  assert.equal(floorHeats(states(idle("climate.living_a"), idle("climate.living_b"), idle("climate.living_c")), room), false, "none heats");
  assert.equal(floorHeats(states(idle("climate.living_a"), heating("climate.living_b")), room), true, "a missing entity does not stop the others");
});

test("no floor heating, or none of its entities known: the floor does not glow", () => {
  assert.equal(floorHeats(states(entity("climate.x", "heat", { hvac_action: "heating" })), {}), false);
  assert.equal(floorHeats(states(), { floor_heating: "climate.gone", floor_heating_more: ["climate.gone_too"] }), false);
  assert.equal(floorHeats(states(), { floor_heating: null, floor_heating_more: null }), false);
});

test("the entities of a room's floor heating: the first one and the further circuits, without blanks, 'none' or repeats", () => {
  assert.deepEqual(floorHeatingEntities({}), []);
  assert.deepEqual(floorHeatingEntities({ floor_heating: "climate.a" }), ["climate.a"], "a plan from before keeps its one entity");
  assert.deepEqual(floorHeatingEntities({ floor_heating: "climate.a", floor_heating_more: ["climate.b", "", "none", "climate.a", "climate.c"] }), ["climate.a", "climate.b", "climate.c"]);
  // left behind by an older version that cleared the first one: the further circuits still count
  assert.deepEqual(floorHeatingEntities({ floor_heating: null, floor_heating_more: ["climate.b"] }), ["climate.b"]);
  // a stale "none" (a hand-written plan) in the first field: the further circuits still count, and still glow
  assert.deepEqual(floorHeatingEntities({ floor_heating: "none", floor_heating_more: ["climate.b"] }), ["climate.b"]);
  assert.equal(floorHeats(states(entity("climate.b", "heat", { hvac_action: "heating" })), { floor_heating: "none", floor_heating_more: ["climate.b"] }), true);
});

test("the editor's slots become the stored fields: the first in floor_heating, the rest in floor_heating_more", () => {
  // one entity is stored exactly as before, so a plan with one heating circuit does not change
  assert.deepEqual(floorHeatingFields(["climate.a", null]), { floor_heating: "climate.a", floor_heating_more: undefined });
  assert.deepEqual(floorHeatingFields(["climate.a", "climate.b", null]), { floor_heating: "climate.a", floor_heating_more: ["climate.b"] });
  // "none" in the first slot takes it out and the next circuit moves up
  assert.deepEqual(floorHeatingFields(["none", "climate.b", "climate.c"]), { floor_heating: "climate.b", floor_heating_more: ["climate.c"] });
  assert.deepEqual(floorHeatingFields(["climate.a", "none"]), { floor_heating: "climate.a", floor_heating_more: undefined });
  assert.deepEqual(floorHeatingFields(["none"]), { floor_heating: null, floor_heating_more: undefined });
  assert.deepEqual(floorHeatingFields(["climate.a", "climate.a"]), { floor_heating: "climate.a", floor_heating_more: undefined }, "a repeat is dropped");
  const many = Array.from({ length: FLOOR_HEATING_MORE_MAX + 3 }, (_, i) => `climate.c${i}`);
  assert.equal(floorHeatingFields(many).floor_heating_more?.length, FLOOR_HEATING_MORE_MAX, "as many as the server accepts");
});
