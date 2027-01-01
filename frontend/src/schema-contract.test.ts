// What the editor writes must be what the server accepts (#123, #128: a plan that cannot be saved is the worst kind of bug).
// This test builds plans with the roof, overhang, dormer and raised-room operations of the editor and keeps them in
// tests/fixtures/frontend_plans.json; tests/test_schema_contract.py (Python, CI) validates that file against schema.py.
// After a change that is meant to alter what the editor writes: UPDATE_FIXTURES=1 npm test

import assert from "node:assert/strict";
import { newFenceLine, newFreeWall, wallOnSide } from "./components/editor/ops/items.ts";
import { applyWallJoins, wallJoins } from "./geometry/wall-joins.ts";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
import { floorHeatingFields } from "./live/floor-heating.ts";
import { normalizeBuilding, type Building, type RoofSection } from "./model.ts";
import { proposeDormer, roofSectionsFromRooms } from "./roof-sections.ts";

const FIXTURE = new URL("../../tests/fixtures/frontend_plans.json", import.meta.url);
// @ts-expect-error the preview data is plain JavaScript
const demo = (await import("../../preview/demo-data.js")) as { DEMO_BUILDING: Building };

function plans() {
  const base = normalizeBuilding(structuredClone(demo.DEMO_BUILDING));
  // a raised and a sunken room (#57, #131)
  const rooms = base.floors[0].rooms;
  if (rooms[0]) rooms[0].floor_offset = 0.305;
  if (rooms[1]) rooms[1].floor_offset = -0.2;
  // underfloor heating with one thermostat per heating circuit
  if (rooms[0]) Object.assign(rooms[0], floorHeatingFields(["climate.floor_a", "climate.floor_b", "valve.floor_c"]));
  // what 0.31.2 writes: walls drawn by a face and joined (#125), a gate moved by a relay (#134), the own look's glass (D#82),
  // reversed solar sensors, a pipe that branches off another (D#118)
  const ground = base.floors[0];
  // A Companion App tag after recording a room in the Bluetooth editor (#475).
  base.settings.ble = { tags: [...(base.settings.ble?.tags ?? []), {
    id: "ble_phone", name: "Phone", ibeacon: "12345678-1234-4abc-8123-123456789abc_100_40004",
    prints: [{ room: ground.rooms[0].id, rssi: { proxy: -67 } }], scanners: { proxy: "Hall" },
  }] };
  // a device that glows in its own colour with an effect while on (#229)
  if (ground.furniture[0]) Object.assign(ground.furniture[0], { state_entity: "binary_sensor.laeuft", on_color: "#3b82f6", on_effect: "pulse", light_kelvin: 2700, readout_entity: "sensor.furniture_readout" });
  // a piece with its own tap, double tap and hold actions (#206)
  if (ground.furniture[1]) Object.assign(ground.furniture[1], { tap: { action: "toggle" }, double_tap: { action: "service", target: "scene.turn_on", data: { entity_id: "scene.film" } }, hold: { action: "none" } });
  // a placed device's pin in its own colour and animation while on (#229)
  if (ground.placements[0]) Object.assign(ground.placements[0], { on_color: "#22d3ee", on_effect: "flicker", light_kelvin: 6000 });
  // a robot vacuum with its own map camera and calibration (#311)
  ground.furniture.push({ id: "robot-own-map", type: "robot_vacuum", x: 2, z: 2, rotation: 0, w: 0.36, d: 0.36, h: 0.1, variant: null, map_camera: "camera.robot_map", map_dock: [5120, 3300], vacuum_map: { a: [1, 1], ga: [0, 0], b: [3, 1], gb: [100, 0], mirror: false } } as (typeof ground.furniture)[number]);
  const parking = ground.furniture.find((item) => item.type === "parking");
  if (parking) parking.car = { ...(parking.car ?? {}), power_source: "sensor.wallbox_power" };
  // a sit/stand desk whose height follows an entity (#214)
  ground.furniture.push({ id: "desk-live", type: "desk", x: 1, z: 1, rotation: 0, w: 1.4, d: 0.7, h: 0.75, variant: null, height_entity: "sensor.desk_height" } as (typeof ground.furniture)[number]);
  ground.walls = [...(ground.walls ?? []), { ...newFreeWall(...wallOnSide([20, 1], [24, 1], 0.3, "left")), id: "wall_face_a", thickness: 0.3, axis: "left" }, { ...newFreeWall(...wallOnSide([20, 1], [20, 4], 0.12, "right")), id: "wall_face_b", axis: "right" }];
  applyWallJoins(ground, wallJoins(ground.walls, base.settings.wall_interior));
  // a fence line with a gate that follows a contact (#268)
  ground.outdoor.push({ ...newFenceLine([22, 6], [28, 6]), id: "fence_line", height: 1.4, gates: [{ id: "fence_line_gate", edge: 0, offset: 3, width: 1.2, kind: "single", contact: "binary_sensor.gartentor" }] });
  // a raised terrace with a solid plinth (#162)
  ground.outdoor.push({ id: "terrace_plinth", type: "terrace", points: [[30, 1], [34, 1], [34, 4], [30, 4]], offset: 0.6, plinth: true });
  const gate = ground.openings.find((o) => o.type === "garage") ?? ground.openings[0];
  if (gate) gate.cover = "switch.garage_relay";
  // a floor tone (#263), the room doors' colour and one door's own (#264)
  if (rooms[0]) { rooms[0].floor_color = "#3b2a1e"; rooms[0].floor_gloss = "matte"; rooms[0].floor_direction = 45; }
  // panes per leaf, a transom bar and unequal sashes (#271)
  const win = ground.openings.find((o) => o.type === "window");
  if (win) Object.assign(win, { leaves: 2, rows: 3, transom: 0.7, split: 0.6 });
  // a triangular window with its tip at one end (#219)
  const gableWin = ground.openings.find((o) => o.type === "window" && o !== win && o.leaves === 1 && o.sill >= 0.5);
  if (gableWin) Object.assign(gableWin, { shape: "triangle", apex: 0.25 });
  // a glass wall whose top follows the roof (#183)
  // (a new opening: the existing windows keep their own fields under test, such as the two-leaf one with a second contact)
  const glassWall = ground.openings.find((o) => o.type === "window" && o !== win && o !== gableWin);
  if (glassWall) ground.openings.push({ ...glassWall, id: "glass_wall_roof", style: "glass_wall", to_roof: true, contact: null, contact2: null, cover: null, leaves: 1 });
  const glassDoor = ground.openings.filter((o) => o.type === "door")[1];
  if (glassDoor) Object.assign(glassDoor, { leaves: 2, style: "glass", rows: 3, split: 0.6 });
  base.settings.door_color = "#ffffff";
  base.settings.roof_color = "#8a3b2a";
  const door = ground.openings.find((o) => o.type === "door");
  if (door) door.color = "#7a5c3e";
  base.settings.own_look = { dark: "#3b2a1e", light: "#c9b79c", lines: "#f0c080", background: "#17120e", glass: "#88bbdd" };
  base.energy.solar_invert = true;
  base.energy.flow_min_w = 2.5;
  base.energy.pipes = [{ id: "riser", name: "Strang", kind: "supply", entity: null }, { id: "branch", name: "Abzweig", kind: "supply", entity: "climate.wohnzimmer" }];
  base.energy.routes = [...(base.energy.routes ?? []), { key: "pipe:riser", points: [{ floor_id: ground.id, x: 1, z: 1 }, { floor_id: ground.id, x: 1, z: 5 }] }, { key: "pipe:branch", points: [{ floor_id: ground.id, x: 1, z: 3 }, { floor_id: ground.id, x: 4, z: 3 }] }];
  const roofs: Record<string, unknown> = {};
  const shapes: NonNullable<RoofSection["shape"]>[] = ["gable", "halfhip", "hip", "mansard", "pyramid", "pent", "flat", "parapet"];
  for (const shape of shapes) {
    const sections: RoofSection[] = roofSectionsFromRooms(base).map((s, i) => ({ ...s, shape, flip: i % 2 === 0, rotation: i === 1 ? 30 : null, overhang_sides: i % 2 ? { a: 0.05, u0: 0.1 } : null }));
    if (sections[0]) sections.push(proposeDormer(sections[0] as never, "a", "dormer_1") as RoofSection);
    // a window in the dormer's front gable (#230)
    roofs[shape] = { ...base.settings.roof, type: "custom", sections, windows: [...(base.settings.roof.windows ?? []), { id: "rwin_front", face: "dormer_1:front", u: 0.6, v: 0.2, w: 0.8, h: 0.8, cover: null, contact: "binary_sensor.gaube", tilt: null }, ...(sections[0] ? [{ id: "rwin_cut", face: `${sections[0].id}:a`, u: 1, v: 0.5, w: 1.5, h: 1.5, open: true }] : [])] };
  }
  return { base, roofs };
}

test("the plans the editor writes are the ones the server schema accepts (fixture for tests/test_schema_contract.py)", () => {
  const text = JSON.stringify(plans(), null, 1) + "\n";
  if (process.env.UPDATE_FIXTURES === "1" || !existsSync(FIXTURE)) writeFileSync(FIXTURE, text);
  assert.equal(readFileSync(FIXTURE, "utf8"), text, "tests/fixtures/frontend_plans.json is stale: run UPDATE_FIXTURES=1 npm test");
});
