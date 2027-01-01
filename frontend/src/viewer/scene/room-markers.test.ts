import assert from "node:assert/strict";
import test from "node:test";
import type { Vec2 } from "../../model.ts";
import { covered, type Obstacles } from "../wall-spots.ts";
import { markerScale, overOtherRoom, personSize, personSpot, fullSize, lensPoint, nameSpot } from "./room-markers.ts";

const points: Vec2[] = [[0, 0], [4, 0], [4, 4], [0, 4]];
const room = { points, ground: 0, top: 2.5 };
const axes = { right: [1, 0, 0] as [number, number, number], up: [0, 1, 0] as [number, number, number], size: 0.5 };
const empty: Obstacles = { walls: [], boxes: [] };
const table = { x: 2, z: 2, cos: 1, sin: 0, w: 0.8, d: 0.8, y0: 0, y1: 1.1 };

test("a marker shrinks with the room and is never drawn larger than now", () => {
  assert.equal(markerScale(0.35, 1, 2, 800, 34), 1);
  const far = markerScale(0.35, 40, 2, 800, 34);
  assert.ok(far < 0.3);
  assert.ok(Math.abs(markerScale(0.35, 80, 2, 800, 34) - far / 2) < 1e-9);
});

test("a person in a free room stays at their place", () => {
  assert.deepEqual(personSpot({ x: 2, z: 2 }, [2, 8, 12], axes, room, empty, 0, null), { at: [2, 0.9, 2], free: 1 });
});

test("a person at a table stands beside or above it, and stays there while that place is free", () => {
  const things: Obstacles = { walls: [], boxes: [table] };
  const spot = personSpot({ x: 2, z: 2 }, [2, 8, 12], axes, room, things, 0, null);
  assert.equal(spot.free, 1);
  assert.notDeepEqual(spot.at, [2, 0.9, 2]);
  assert.deepEqual(personSpot({ x: 2, z: 2 }, [2.2, 8, 12], axes, room, things, 0, spot.at).at, spot.at);
});

test("a wall in front covers the marker, unless it is glass", () => {
  const things: Obstacles = { walls: [{ a: [-1, 5], b: [5, 5], top: 2.5, bucket: 3 }], boxes: [] };
  const low: [number, number, number] = [2, 1.2, 12];
  assert.equal(personSpot({ x: 2, z: 2 }, low, axes, room, things, 0, null).free, 0);
  assert.equal(personSpot({ x: 2, z: 2 }, low, axes, room, things, 1 << 3, null).free, 1);
});

test("what is seen over the room's back wall lies in another room", () => {
  assert.equal(overOtherRoom([2, 3, 12], [2, 2.9, 1], points, 2.5), true);
  assert.equal(overOtherRoom([2, 8, 12], [2, 1, 2], points, 2.5), false);
});

test("a marker gets its full size and tap area back when the setting is switched off", () => {
  const classes = new Set(["nf-person", "nf-in-room"]);
  const props = new Map([["--nf-tap", "-12.0px"]]);
  const pin = {
    classList: { contains: (c: string) => classes.has(c), remove: (c: string) => void classes.delete(c) },
    style: { removeProperty: (p: string) => void props.delete(p) },
  } as unknown as HTMLElement;
  assert.equal(fullSize(pin), "");
  assert.deepEqual([[...classes], props.size], [["nf-person"], 0]);
});

const wall: Obstacles = { walls: [{ a: [0, 4], b: [4, 4], top: 2.5, bucket: 1 }], boxes: [table] };

test("a room's name shows from inside and over its walls, never through one", () => {
  assert.ok(nameSpot([2, 1.6, 3.5], axes, [2, 2], [0.4, 0.1], room, wall, 0));
  assert.equal(nameSpot([2, 1.6, 8], axes, [2, 2], [0.4, 0.1], room, wall, 0), null);
  assert.ok(nameSpot([2, 1.6, 8], axes, [2, 2], [0.4, 0.1], { ...room, top: 0 }, wall, 1 << 1) === null, "nor over another room");
});

test("a camera drawn inside its wall shows on the side it looks to, and not from behind", () => {
  const p = lensPoint({ x: 2, y: 2, z: 4.05 }, 180);
  assert.ok(Math.abs(p[2] - 3.85) < 1e-9);
  assert.equal(covered([2, 1.6, 1], p, { ...wall, boxes: [] }, 0), false);
  assert.equal(covered([2, 1.6, 8], p, { ...wall, boxes: [] }, 0), true);
  assert.deepEqual(lensPoint({ x: 1, y: 2, z: 3 }, undefined), [1, 2, 3]);
});

test("a person's face keeps its size on the screen, grows with the room close by and shrinks with it far away", () => {
  const px = (distance: number) => 30 * markerScale(personSize(distance, 2, 800), distance, 2, 800, 30, Infinity);
  assert.ok(Math.abs(px(10) - 34) < 1e-9);
  assert.ok(px(3) > 80 && px(40) < 20, `${px(3)} ${px(40)}`);
});
