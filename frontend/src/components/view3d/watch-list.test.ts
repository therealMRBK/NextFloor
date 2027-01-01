import assert from "node:assert/strict";
import { test } from "node:test";
import { box, entity, floorWith, hassOf } from "../../entities/fixtures.ts";
import type { Building, Furniture } from "../../model.ts";
import { watchedEntities, type WatchInputs } from "./watch-list.ts";

const tv: Furniture = { id: "tv1", type: "tv_board", x: 1, z: 1, rotation: 0, w: 1, d: 0.4, h: 0.5, variant: null, state_entity: "binary_sensor.state", door_left: "binary_sensor.left", soc: "sensor.soc", temp_entity: "sensor.fridge_temp", temp_entity2: "sensor.freezer_temp" };
const building = (extra: Record<string, unknown> = {}): Building =>
  ({
    version: 1,
    floors: [floorWith([box("r", 0, 0, 4, 4, "lounge")], { furniture: [tv], placements: [{ entity_id: "light.a", x: 1, z: 1, y: null }] })],
    settings: { roof: { type: "none", pitch: 35, overhang: 0, windows: [{ id: "w", face: "main:a", u: 0, v: 0, cover: "cover.roof", contact: "none" }], solar: [{ id: "f", face: "main:a", u: 0, v: 0, rows: 1, cols: 1, portrait: true, entity: "sensor.pv" }], strings: [] } },
    energy: { grid: "sensor.grid", solar: null, battery: null, battery_soc: null, consumption: null, tariff: null },
    presence: [{ person: "person.anna", sensor: "sensor.anna_room" }],
    ...extra,
  }) as unknown as Building;

function inputs(extra: Partial<WatchInputs> = {}): WatchInputs {
  const hass = hassOf([entity("light.a", "on"), entity("sensor.room_temp", "20", { device_class: "temperature" })], { "sensor.room_temp": { area_id: "lounge" }, "light.a": { area_id: "lounge" } }, { areas: { lounge: { area_id: "lounge", name: "Lounge" } } });
  return { hass, building: building(), openingLinks: new Map(), furnitureLinks: new Map(), needsRoomSensors: false, alertSources: null, weatherEntityId: null, ...extra };
}

test("placed devices, energy sensors, presence, furniture links, the roof and the sun are watched", () => {
  const ids = watchedEntities(inputs());
  for (const id of ["light.a", "sensor.grid", "person.anna", "sensor.anna_room", "binary_sensor.state", "binary_sensor.left", "sensor.soc", "sensor.fridge_temp", "sensor.freezer_temp", "cover.roof", "sensor.pv", "sun.sun"]) assert.ok(ids.includes(id), id);
});

test("an entity set to 'none' on a roof window is not watched, and nothing appears twice", () => {
  const ids = watchedEntities(inputs());
  assert.equal(ids.includes("none"), false);
  assert.equal(new Set(ids).size, ids.length);
});

test("roof window motor state is watched so the sash redraws when it moves (#190)", () => {
  const b = building();
  b.settings.roof.windows![0].window = "cover.motor";
  assert.ok(watchedEntities(inputs({ building: b })).includes("cover.motor"));
});

test("the sensors of the rooms' areas are only watched when the heat map or room labels need them", () => {
  assert.equal(watchedEntities(inputs()).includes("sensor.room_temp"), false);
  assert.equal(watchedEntities(inputs({ needsRoomSensors: true })).includes("sensor.room_temp"), true);
});

test("a sensor chosen for a room is watched with them, also from another area and while it is away", () => {
  const b = building();
  b.floors[0].rooms[0].climate = { temperature: ["sensor.attic", "sensor.gone"], humidity: "sensor.damp", co2: "none" };
  assert.equal(watchedEntities(inputs({ building: b })).includes("sensor.attic"), false);
  const ids = watchedEntities(inputs({ building: b, needsRoomSensors: true }));
  for (const id of ["sensor.attic", "sensor.gone", "sensor.damp", "sensor.room_temp"]) assert.ok(ids.includes(id), id);
  assert.equal(ids.includes("none"), false);
});

test("opening links bring their blinds, contacts and positions along", () => {
  const links = new Map([["o1", { cover: "cover.blind", contact: "binary_sensor.window", tilt: null, contact2: "binary_sensor.second", position: "sensor.pos" }]]);
  const ids = watchedEntities(inputs({ openingLinks: links as never }));
  for (const id of ["cover.blind", "binary_sensor.window", "binary_sensor.second", "sensor.pos"]) assert.ok(ids.includes(id), id);
});

test("a robot's position tracker is watched, so every coordinate change redraws the robot (#210)", () => {
  const robot = { id: "rv", type: "robot_vacuum", x: 1, z: 1, rotation: 0, w: 0.4, d: 0.4, h: 0.1, variant: null };
  const base = inputs();
  const withRobot = (hass: typeof base.hass) => ({ ...base, hass, building: { ...base.building, floors: [{ ...base.building.floors[0], furniture: [robot] }] } as unknown as typeof base.building });
  const tracker = hassOf([entity("device_tracker.roomba", "kitchen", { map_x_mm: 100, map_y_mm: 200 })]);
  assert.equal(watchedEntities(withRobot(tracker)).includes("device_tracker.roomba"), true);
  // without a robot in the plan nothing of the sort is watched
  assert.equal(watchedEntities({ ...base, hass: tracker }).includes("device_tracker.roomba"), false);
});

test("every heating circuit of a room's floor heating is watched", () => {
  const b = building();
  Object.assign(b.floors[0].rooms[0], { floor_heating: "climate.living_a", floor_heating_more: ["climate.living_b", "none", "climate.living_c"] });
  const ids = watchedEntities(inputs({ building: b }));
  for (const id of ["climate.living_a", "climate.living_b", "climate.living_c"]) assert.ok(ids.includes(id), id);
  assert.equal(ids.includes("none"), false);
});

test("an entity targeted by a furniture tap updates its marker (discussion #396)", () => {
  const b = building();
  b.floors[0].furniture = [{ ...tv, tap: { action: "more_info", target: "cover.screen" } }];
  assert.ok(watchedEntities(inputs({ building: b })).includes("cover.screen"));
});
