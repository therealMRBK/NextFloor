import assert from "node:assert/strict";
import { test } from "node:test";
import { box } from "../../../entities/fixtures.ts";
import { wallAxisLine } from "./items.ts";
import { snapToPlan } from "./snapping.ts";

const options = (extra = {}) => ({ rooms: [box("a", 0, 0, 4, 3)], grid: 0.1, reach: 0.2, ...extra });

test("a point near a corner of a room lands on it and shows the guide", () => {
  const snapped = snapToPlan([4.05, 0.08], options());
  assert.deepEqual(snapped.point, [4, 0]);
  assert.deepEqual(snapped.guides, { point: [4, 0] });
});

test("a point near a wall lands on it, so walls can meet in a T", () => {
  const snapped = snapToPlan([2.04, 3.1], options());
  assert.deepEqual(snapped.point, [2, 3]);
  assert.deepEqual(snapped.guides.point, [2, 3]);
});

test("far from everything the point lands on the grid", () => {
  const snapped = snapToPlan([7.04, 8.97], options());
  assert.deepEqual(snapped.point, [7, 9]);
  assert.deepEqual(snapped.guides, {});
});

test("a point is lined up with the x or z of a corner along that axis only", () => {
  const snapped = snapToPlan([4.12, 8.07], options({ rooms: [box("a", 0, 0, 4, 3)] }));
  assert.equal(snapped.point[0], 4);
  assert.equal(snapped.point[1], 8.1);
  assert.deepEqual(snapped.guides, { x: 4 });
});

test("the room being moved is not something to snap to, and free placement is up to the caller", () => {
  const moving = snapToPlan([4.05, 0.08], options({ skip: { roomId: "a" } }));
  assert.deepEqual(moving.point, [4, 0.1]);
  const oneCorner = snapToPlan([4.05, 0.08], options({ skip: { roomId: "a", index: 1 } }));
  assert.deepEqual(oneCorner.guides.point ?? null, null, "the corner skipped; the wall next to it is still near");
});

test("walls along an axis are held to the grid when snapped to", () => {
  const snapped = snapToPlan([2.37, 3.12], options({ grid: 0.5, reach: 0.3 }));
  assert.deepEqual(snapped.point, [2.5, 3]);
});

// a room with a slanting wall from (4, 2) to (2, 4): its line runs on as x + z = 6 (#252)
const slanted = (extra = {}) => ({ rooms: [{ ...box("a", 0, 0, 4, 4), points: [[0, 0], [4, 0], [4, 2], [2, 4], [0, 4]] as [number, number][] }], grid: 0.1, reach: 0.2, extend: true, ...extra });

test("drawing near where a slanting wall would run on lands on that line and shows it (#252)", () => {
  const snapped = snapToPlan([5.06, 1.03], slanted());
  assert.deepEqual(snapped.point, [5.015, 0.985]);
  assert.deepEqual(snapped.guides, { lines: [[[4, 2], [2, 4]]] });
});

test("where that line crosses the line through other corners, the point lands on the crossing (#252)", () => {
  const snapped = snapToPlan([6.08, 0.05], slanted());
  assert.deepEqual(snapped.point, [6, 0]);
  assert.deepEqual(snapped.guides, { point: [6, 0], lines: [[[4, 2], [2, 4]]], z: 0 });
});

test("lines run on only when asked, and not from the walls at the corner being dragged (#252)", () => {
  assert.deepEqual(snapToPlan([5.06, 1.03], slanted({ extend: false })).point, [5.1, 1]);
  assert.deepEqual(snapToPlan([5.06, 1.03], slanted({ skip: { roomId: "a", index: 2 } })).point, [5.1, 1]);
  assert.deepEqual(snapToPlan([5.06, 1.03], slanted({ skip: { roomId: "a", index: 0 } })).point, [5.015, 0.985], "other corners of the same room keep their lines");
});

// #252: a free wall's end is a corner too: its height (z) and its x line up a new wall, though no room corner is there
const wall = (id: string, a: [number, number], b: [number, number]) => ({ id, a, b });
const upper = wall("up", [0, 0], [0, 3]);

test("a free wall's free end gives the line through it to line up with (#252)", () => {
  const snapped = snapToPlan([-1.04, 3.08], { rooms: [], walls: [upper], grid: 0.1, reach: 0.2 });
  assert.deepEqual(snapped.point, [-1, 3]);
  assert.deepEqual(snapped.guides, { z: 3 });
});

test("near the end itself it lands on it, and a dragged wall's own ends are skipped (#252)", () => {
  assert.deepEqual(snapToPlan([0.05, 3.05], { rooms: [], walls: [upper], grid: 0.1, reach: 0.2 }).guides, { point: [0, 3] });
  assert.deepEqual(snapToPlan([0.04, 3.08], { rooms: [], walls: [upper], skipWall: { id: "up", end: "b" }, grid: 0.1, reach: 0.2 }).guides, { x: 0 });
});

test("dragging one end of a wall still lines up with its own fixed end (#252)", () => {
  const dragged = wall("w", [0, 0], [3, 0]);
  const snapped = snapToPlan([3, 0.04], { rooms: [], walls: [dragged], skipWall: { id: "w", end: "b" }, grid: 0.1, reach: 0.2 });
  assert.deepEqual(snapped.guides, { z: 0 });
});

test("a wall drawn by its face is snapped to along the line the user sees, not its middle (#252)", () => {
  const face = { id: "f", a: [1.12, 0] as [number, number], b: [1.12, 3] as [number, number], thickness: 0.24, axis: "left" as const };
  const [a, b] = wallAxisLine(face, 0.12);
  assert.deepEqual(snapToPlan([1, 3.03], { rooms: [], walls: [{ id: "f", a, b }], grid: 0.1, reach: 0.2 }).point, [1, 3]);
});
