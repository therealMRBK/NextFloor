import assert from "node:assert/strict";
import { test } from "node:test";
import type { Vec2 } from "../model.ts";
import { generateWalls, wallOptions } from "./walls.ts";
import { alignRooms, overlappingWalls } from "./align.ts";

const opt = wallOptions({ wall_exterior: 0.24, wall_interior: 0.12 });
const interior = (rooms: { id: string; points: Vec2[] }[]) => generateWalls(rooms as never, opt).walls.filter((w) => !w.exterior).length;

test("rooms whose shared edge is a centimetre off or slightly kinked are snapped together, so they share one wall (#121)", () => {
  // the neighbour's corner sits 1.2 cm off and its edge runs at a slight angle
  const a = { id: "a", points: [[0, 0], [4, 0], [4, 3], [0, 3]] as Vec2[] };
  const b = { id: "b", points: [[4.012, 0], [8, 0], [8, 3], [3.995, 3.01]] as Vec2[] };
  assert.equal(interior([a, b]), 0, "before: two exterior walls grown into each other");
  const { points, pairs } = alignRooms([a, b]);
  assert.deepEqual(pairs, [["a", "b"]]);
  assert.equal(points.has("a"), false, "the earlier room stays put");
  const moved = points.get("b")!;
  assert.deepEqual(moved[0], [4, 0]);
  assert.deepEqual(moved[3], [4, 3]);
  assert.equal(interior([a, { id: "b", points: moved }]), 1);
  assert.deepEqual(b.points[0], [4.012, 0], "input untouched");
});

test("a corner near the middle of a neighbour's edge lands on that edge; far or exact points stay", () => {
  const a = { id: "a", points: [[0, 0], [6, 0], [6, 3], [0, 3]] as Vec2[] };
  const b = { id: "b", points: [[2, 3.02], [5, 3.0], [5, 6], [2, 6]] as Vec2[] };
  const c = { id: "c", points: [[10, 0], [12, 0], [12, 2], [10, 2]] as Vec2[] };
  const { points } = alignRooms([a, b, c]);
  assert.deepEqual(points.get("b")?.[0], [2, 3]);
  assert.equal(points.has("c"), false);
  assert.deepEqual(alignRooms([a, { id: "d", points: [[2, 3.1], [5, 3.1], [5, 6], [2, 6]] }]).points.size, 0, "10 cm is a real gap, not a slip");
});

test("a corner between two nearly parallel edges does not hop back and forth for ever", () => {
  const a = { id: "a", points: [[0, 0], [4, 0], [4, 3], [0, 3]] as Vec2[] };
  const c = { id: "c", points: [[4.009, 3.5], [8, 3.5], [8, 6], [4.009, 6]] as Vec2[] };
  const b = { id: "b", points: [[4.004, -1], [6, -1], [6, 8], [4.004, 8]] as Vec2[] };
  const { points } = alignRooms([a, c, b]);
  const x = points.get("b")?.[0][0] ?? 4.004;
  assert.ok(Math.abs(x - 4) <= 0.01, `corner stays between the two edges (${x})`);
});

test("two rooms a few centimetres apart, each with its own wall, are reported; rooms sharing a wall are not", () => {
  const a = { id: "a", points: [[0, 0], [4, 0], [4, 3], [0, 3]] as Vec2[] };
  const gap = { id: "b", points: [[4.1, 0], [8, 0], [8, 3], [4.1, 3]] as Vec2[] };
  const shared = { id: "c", points: [[4, 0], [8, 0], [8, 3], [4, 3]] as Vec2[] };
  assert.deepEqual(overlappingWalls(generateWalls([a, gap] as never, opt).walls).map((p) => [...p].sort()), [["a", "b"]]);
  assert.deepEqual(overlappingWalls(generateWalls([a, shared] as never, opt).walls), []);
});
