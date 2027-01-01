import assert from "node:assert/strict";
import test from "node:test";
import type { Wall } from "../geometry/walls.ts";
import type { Floor } from "../model.ts";
import type { OpeningInfo } from "./build.ts";
import { covered, lentWalls, obstaclesOf, pickSpot, spotScore, wallSpots, widestGap } from "./wall-spots.ts";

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
  assert.deepEqual(widestGap(4, [[7, 9], [-3, -2]]), [0, 4], "pieces beyond its ends take nothing away");
});

test("every wall offers its middle, looking into the room; a cabinet pushes the card beside it, a low table does not", () => {
  const free = spotsOf();
  assert.equal(free.length, 4);
  const back = free.find((s) => s.bucket === 0)!;
  assert.ok(Math.abs(back.x - 2) < 1e-6 && back.z > 0.1 && back.z < 0.2);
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

test("where the full card does not fit it goes higher first, then gets smaller", () => {
  const at = (furniture: object[]) => spotsOf(furniture).find((s) => s.bucket === 0);
  assert.equal(at([])!.scale, 1);
  const higher = at([{ ...cabinet, x: 2, w: 3.9, h: 1.55 }])!;
  assert.ok(higher.scale === 1 && higher.y > 1.7, `${higher.scale} ${higher.y}`);
  const smaller = at([{ ...cabinet, x: 1.7, w: 3.4 }])!;
  assert.ok(smaller.scale < 1 && smaller.x > 3.4, `${smaller.scale} ${smaller.x}`);
});

test("paint on a wall and panelling as large as a small room leave the wall free", () => {
  assert.equal(spotsOf([{ ...cabinet, x: 2, z: 0.05, w: 4, d: 0.002, h: 2.5 }]).length, 4);
  const small = { ...floorOf([{ ...cabinet, x: 1, z: 1, w: 2, d: 2, h: 2.5 }]), rooms: [{ id: "r", points: [[0, 0], [2, 0], [2, 2], [0, 2]] }] } as unknown as Floor;
  const around = [[0, 0], [2, 0], [2, 2], [0, 2]].map((a, i, all) => ({ ...walls[i], a, b: all[(i + 1) % 4] }) as Wall);
  assert.equal(wallSpots(small, around, buckets, [], 0.6, 0.56).get("r")?.length, 4);
});

test("a small place is left for a wall where the full card can be read", () => {
  const floor = floorOf();
  const things = obstaclesOf(floor, walls, buckets);
  const [back, side] = [0, 3].map((b) => spotsOf().find((s) => s.bucket === b)!);
  const eye = [5, 6, 6] as const;
  const scores = [back, { ...side, scale: 0.55 }].map((s) => spotScore(s, eye, things, 0xffff, 0, 0.6, 0.56));
  assert.ok(scores[1] > 0.4, String(scores));
  assert.equal(pickSpot(scores, 1), 0);
});

test("a room without a card lends its walls to the room it is open to, at that room's height", () => {
  const cards = new Set(["r", "x"]);
  assert.deepEqual([...lentWalls([["r", "stairs"], ["x", "stairs"], ["r", "x"], ["hall", "attic"]], cards)], [["stairs", "r"]]);
  const floor = { ...floorOf(), rooms: [{ id: "r", points: corners }, { id: "stairs", points: [[4, 0], [6, 0], [6, 3], [4, 3]], floor_offset: -2 }] } as unknown as Floor;
  const wall = { ...walls[0], a: [4, 0], b: [6, 0], roomLeft: "stairs" } as Wall;
  const spots = (lent?: Map<string, string>) => wallSpots(floor, [...walls, wall], [...buckets, 4], [], 0.6, 0.56, lent);
  assert.equal(spots().get("r")!.length, 4);
  const got = spots(new Map([["stairs", "r"]]));
  assert.equal(got.get("r")!.length, 5);
  assert.equal(got.get("stairs"), undefined);
  assert.equal(got.get("r")!.find((s) => s.bucket === 4)!.y, 1.7);
});

test("a wall is seen through an open passage, below its top and not beside it", () => {
  const passage = { opening: { type: "door", style: "passage" }, bucket: 2, start: [1.5, 3], axis: [1, 0], width: 1, toRoom: [0, -1], faceRoom: 0.05, faceOut: 0.05, sill: 0, top: 2.1, hingeAtStart: true, exterior: true } as unknown as OpeningInfo;
  const things = (openings: OpeningInfo[]) => obstaclesOf(floorOf(), walls, buckets, openings);
  const eye = [2, 1.6, 6] as const;
  assert.equal(covered(eye, [2, 1.7, 0.1], things([]), 0), true);
  assert.equal(covered(eye, [2, 1.7, 0.1], things([passage]), 0), false);
  assert.equal(covered(eye, [3.9, 1.7, 0.1], things([passage]), 0), true);
  assert.equal(covered([2, 2.3, 3.5], [2, 2.2, 0.1], things([passage]), 0), true);
  assert.equal(covered(eye, [2, 1.7, 0.1], things([{ ...passage, opening: { ...passage.opening, style: "interior" } }]), 0), true);
});

test("a door molding as a model of its own hides nothing behind the passage; a cabinet before it does", () => {
  const passage = { opening: { type: "door", style: "passage" }, bucket: 2, start: [1.5, 3], axis: [1, 0], width: 1, toRoom: [0, -1], faceRoom: 0.05, faceOut: 0.05, sill: 0, top: 2.1, hingeAtStart: true, exterior: true } as unknown as OpeningInfo;
  const seen = (f: object) => !covered([2, 1.6, 6], [2, 1.7, 0.1], obstaclesOf(floorOf([{ ...cabinet, x: 2, z: 3, ...f }]), walls, buckets, [passage]), 0);
  assert.equal(seen({ w: 1.3, d: 0.3, h: 2.25 }), true);
  assert.equal(seen({ w: 0.3, d: 1.3, h: 2.25, rotation: 90 }), true);
  assert.equal(seen({ w: 0.9, d: 0.1, h: 2 }), false, "a door in it");
  assert.equal(seen({ w: 1.3, d: 0.6, h: 2.25 }), false, "a cabinet");
  assert.equal(seen({ w: 1.3, d: 0.3, h: 2.25, z: 2.5 }), false, "something in front of it");
});

test("under a roof slope a card stays below the wall's own top there, or finds no place", () => {
  // the roof falls from 3.4 m at x = 0 to 0.6 m at x = 4; the side wall at x = 4 is as low as the roof there
  const roof = (x: number) => 3.4 - 0.7 * x;
  const spots = wallSpots(floorOf(), walls, buckets, [], 0.6, 0.56, undefined, roof).get("r")!;
  const back = spots.find((s) => s.bucket === 0)!;
  assert.equal(back.scale, 1);
  assert.ok(roof(back.x + 0.3) >= back.y + 0.28, `${back.x} ${back.y}`);
  assert.ok(back.x < 2, "not in the middle of the wall, where its top is lower");
  assert.equal(spots.some((s) => s.bucket === 1), false);
  // a roof too low for the usual height lets the card hang lower
  assert.ok(wallSpots(floorOf(), walls, buckets, [], 0.6, 0.56, undefined, (x) => 1.9 - Math.abs(x - 2) * 0.3).get("r")!.find((s) => s.bucket === 0)!.y < 1.5);
  const sloping = [{ ...walls[0], height: 2.6, heightEnd: 1 } as Wall, ...walls.slice(1)];
  const own = wallSpots(floorOf(), sloping, buckets, [], 0.6, 0.56).get("r")!.find((s) => s.bucket === 0)!;
  assert.ok(2.6 - 0.4 * (own.x + 0.3) >= own.y + 0.28, `${own.x} ${own.y}`);
});

test("a wall cut by the roof hides only what is behind what is left of it", () => {
  const things = obstaclesOf(floorOf(), walls, buckets, [], (x) => 3.4 - 0.7 * x);
  assert.equal(covered([1, 1.6, 6], [1, 1.7, 0.1], things, 0), true);
  assert.equal(covered([3.5, 1.6, 6], [3.5, 1.7, 0.1], things, 0), false);
});

test("a cabinet beyond the end of a wall leaves the wall its whole length", () => {
  for (const x of [-3, 8]) assert.ok(Math.abs(spotsOf([{ ...cabinet, x, w: 1 }]).find((s) => s.bucket === 0)!.x - 2) < 1e-6, String(x));
  const over = spotsOf([{ ...cabinet, x: 4, w: 2 }]).find((s) => s.bucket === 0)!;
  assert.ok(Math.abs(over.x - 1.47) < 0.01, String(over.x));
});

test("a door that stands open is looked through like a passage, when it is asked for", () => {
  const door = { opening: { id: "d", type: "door", style: "interior" }, bucket: 2, start: [1.5, 3], axis: [1, 0], width: 1, toRoom: [0, -1], faceRoom: 0.05, faceOut: 0.05, sill: 0, top: 2.1, hingeAtStart: true, exterior: true } as unknown as OpeningInfo;
  const hidden = (open?: Set<string>) => covered([2, 1.6, 6], [2, 1.7, 0.1], obstaclesOf(floorOf(), walls, buckets, [door], undefined, open), 0);
  assert.deepEqual([hidden(), hidden(new Set()), hidden(new Set(["d"]))], [true, true, false]);
});
