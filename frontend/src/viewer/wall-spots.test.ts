import assert from "node:assert/strict";
import test from "node:test";
import type { Wall } from "../geometry/walls.ts";
import type { Floor } from "../model.ts";
import type { OpeningInfo } from "./build.ts";
import { covered, obstaclesOf, pickSpot, spotScore, wallSpots, widestGap } from "./wall-spots.ts";

// a room of 4 × 3 m; its walls run along the edges, their faces 5 cm inside
const corners: [number, number][] = [[0, 0], [4, 0], [4, 3], [0, 3]];
const walls = corners.map((a, i) => ({ id: `w${i}`, a, b: corners[(i + 1) % 4], left: 0.05, right: 0.05, exterior: true, roomLeft: "r", roomRight: null, sources: [], footprint: [] }) as Wall);
const buckets = [0, 1, 2, 3];
const floorOf = (furniture: object[] = []) => ({ id: "f", height: 2.6, cut_height: 1, rooms: [{ id: "r", points: corners }], furniture }) as unknown as Floor;
const spotsOf = (furniture: object[] = [], openings: OpeningInfo[] = []) => wallSpots(floorOf(furniture), walls, buckets, openings, 0.6, 0.56).get("r") ?? [];
const cabinet = { id: "c", type: "wardrobe", x: 1.5, z: 0.35, w: 3, d: 0.6, h: 2.2, rotation: 0 };

test("the widest free piece of a wall is found between what covers it", () => {
  assert.deepEqual(widestGap(4, []), [0, 4]);
  assert.deepEqual(widestGap(4, [[2.5, 3], [0.5, 1]]), [1, 2.5]);
  assert.deepEqual(widestGap(4, [[0, 3], [1, 2]]), [3, 4]);
  assert.equal(widestGap(4, [[-1, 5]]), null);
});

test("every wall offers its middle, looking into the room; a cabinet pushes the card beside it, a low table does not", () => {
  const free = spotsOf();
  assert.equal(free.length, 4);
  const back = free.find((s) => s.bucket === 0)!;
  assert.ok(Math.abs(back.x - 2) < 1e-6 && back.z > 0.05 && back.z < 0.15);
  assert.ok(Math.abs(back.normal[0]) < 1e-9 && back.normal[1] === 1);
  assert.ok(spotsOf([cabinet]).find((s) => s.bucket === 0)!.x > 3.3);
  assert.ok(Math.abs(spotsOf([{ ...cabinet, h: 0.8 }]).find((s) => s.bucket === 0)!.x - 2) < 1e-6);
  assert.ok(Math.abs(spotsOf([{ ...cabinet, x: 2, z: 1.5, w: 3.9, d: 2.9 }]).find((s) => s.bucket === 0)!.x - 2) < 1e-6, "panelling around the room is not in the way");
  assert.equal(spotsOf([{ ...cabinet, x: 2, w: 3.9 }]).some((s) => s.bucket === 0), false);
});

test("a card is not placed over a window", () => {
  const window = { opening: { type: "window" }, bucket: 0, start: [0.2, 0], axis: [1, 0], width: 2.4, toRoom: [0, 1], faceRoom: 0.05, faceOut: 0.05, sill: 0.9, top: 2.1, hingeAtStart: true, exterior: true } as unknown as OpeningInfo;
  const spot = spotsOf([], [window]).find((s) => s.bucket === 0)!;
  assert.ok(spot.x > 2.6 + 0.3, String(spot.x));
});

test("a wall seen from behind, cut down or covered by furniture does not count", () => {
  const floor = floorOf();
  const things = obstaclesOf(floor, walls, buckets);
  const back = spotsOf().find((s) => s.bucket === 0)!;
  const eye = [2, 6, 8] as const;
  assert.equal(spotScore(back, eye, things, 0xffff, 0, 0.6, 0.56), 1);
  assert.equal(spotScore(back, [2, 6, -8], things, 0xffff, 0, 0.6, 0.56), 0);
  assert.equal(spotScore(back, eye, things, 0xfffe, 0, 0.6, 0.56), 0);
  const low = [2, 1.6, 8] as const;
  assert.equal(spotScore(back, low, things, 0xffff, 0, 0.6, 0.56), 0, "the front wall is in the way");
  assert.ok(spotScore(back, low, things, 0xffff, 1 << 2, 0.6, 0.56) > 0.9, "unless it is glass");
  const screen = obstaclesOf(floorOf([{ ...cabinet, x: 2, z: 1.5 }]), walls, buckets);
  assert.equal(covered(low, [back.x, back.y, back.z], screen, 1 << 2), true);
});

test("the card stays while it can be read and moves only for a clearly better wall", () => {
  assert.equal(pickSpot([0.8, 1], 0), 0);
  assert.equal(pickSpot([0.4, 1], 0), 1);
  assert.equal(pickSpot([0.6, 0.7], 0), 0);
  assert.equal(pickSpot([0, 0.3], 0), 1);
  assert.equal(pickSpot([0, 0], 0), -1);
  assert.equal(pickSpot([], -1), -1);
});
