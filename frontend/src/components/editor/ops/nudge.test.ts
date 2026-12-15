import assert from "node:assert/strict";
import { test } from "node:test";
import { generateWalls } from "../../../geometry/walls.ts";
import { newFloor, type Opening, type Room } from "../../../model.ts";
import { nudge } from "./nudge.ts";

test("an opening nudged along its edge reaches over the end into the wall in line (#184)", () => {
  const rooms = [
    { id: "a", name: "a", area_id: null, points: [[0, 0], [4, 0], [4, 3], [0, 3]], floor_material: "wood" },
    { id: "b", name: "b", area_id: null, points: [[4, 0], [8, 0], [8, 3], [4, 3]], floor_material: "wood" },
  ] as unknown as Room[];
  const w = { id: "w", room_id: "a", edge: 0, offset: 3.4, width: 1.2, type: "window", sill: 0.9, height: 1.3, hinge: "left", leaves: 1, swing: "in" } as Opening;
  const floor = { ...newFloor("f", "F", 0), rooms, openings: [w] };
  const walls = generateWalls(rooms, { exterior: 0.3, interior: 0.1 }).walls;
  const moved = (list: typeof walls) => {
    const next = structuredClone(floor);
    const n = nudge(next, { kind: "opening", id: "w" }, 0.5, 0, list);
    if (typeof n === "string") throw new Error(n);
    n.apply(next);
    return next.openings[0].offset;
  };
  assert.equal(moved(walls), 3.9);
  assert.equal(moved([]), 3.4, "without the walls it stays within its edge, as before");
});
