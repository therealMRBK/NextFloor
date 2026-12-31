import assert from "node:assert/strict";
import test from "node:test";
import type { Vec2 } from "../../model.ts";
import type { Obstacles } from "../wall-spots.ts";
import { markerScale, overOtherRoom, personSpot, fullSize } from "./room-markers.ts";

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
