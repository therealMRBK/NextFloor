import assert from "node:assert/strict";
import { test } from "node:test";
import type { Building } from "../model.ts";
import { currentRoomLabel, roomButtons } from "./room-buttons.ts";

const house = {
  floors: [
    { id: "eg", name: "Ground", rooms: [{ id: "a", name: "Living room" }, { id: "b", name: "" }] },
    { id: "og", name: "Upper", rooms: [{ id: "c", name: "Study" }] },
    { id: "dg", name: "Attic", rooms: [] },
  ],
} as unknown as Building;

test("the house view offers the rooms of every floor with rooms, grouped by floor", () => {
  const groups = roomButtons(house, null);
  assert.deepEqual(groups.map((g) => [g.floorId, g.rooms.length]), [["eg", 1], ["og", 1]]);
  assert.deepEqual(groups[0].rooms.map((r) => r.id), ["a"], "an unnamed room gets no button (#152)");
  const onlyUnnamed = { floors: [{ id: "x", name: "X", rooms: [{ id: "u", name: " " }] }] } as unknown as Building;
  assert.deepEqual(roomButtons(onlyUnnamed, null), [], "a floor with only unnamed rooms offers no group");
});

test("a shown floor offers only its own rooms, and a missing plan offers none", () => {
  assert.deepEqual(roomButtons(house, "og")[0].rooms.map((r) => r.id), ["c"]);
  assert.deepEqual(roomButtons(house, "dg"), []);
  assert.deepEqual(roomButtons(null, null), []);
});

test("room_buttons: current names the open room, else the shown floor, else all floors (#278)", () => {
  const t = (k: "all_floors" | "outside_area") => (k === "all_floors" ? "All floors" : "Outside");
  assert.equal(currentRoomLabel(house, "og", "c", t), "Study");
  assert.equal(currentRoomLabel(house, null, "a", t), "Living room", "the house view names the open room of any floor");
  assert.equal(currentRoomLabel(house, "eg", null, t), "Ground");
  assert.equal(currentRoomLabel(house, null, null, t), "All floors");
  assert.equal(currentRoomLabel(house, null, "nf-outside", t), "Outside");
  assert.equal(currentRoomLabel(house, "eg", "gone", t), "Ground", "a room no longer in the plan falls back to the floor");
});
