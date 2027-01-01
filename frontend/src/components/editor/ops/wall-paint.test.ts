import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyBuilding, newFloor, type Building, type Room } from "../../../model.ts";
import { paintWall } from "./wall-paint.ts";

const room = (id: string) => ({ id, name: id, points: [[0, 0], [4, 0], [4, 3]] }) as unknown as Room;
const house = (): Building => ({ ...emptyBuilding(), floors: [{ ...newFloor("g", "Ground", 0), rooms: [room("a"), room("b")] }, { ...newFloor("u", "Upper", 2.5), rooms: [room("c")] }] });

test("a colour goes to the wall it was picked for, on whichever floor it lies, and to nothing else", () => {
  const plan = house();
  const next = paintWall(plan, { floor: "u", room: "c" }, "#7c0016")!;
  assert.deepEqual(next.floors.flatMap((f) => f.rooms.map((r) => r.wall_paint ?? null)), [null, null, "#7c0016"]);
  assert.equal(plan.floors[1].rooms[0].wall_paint, undefined, "the plan passed in is not touched");
  assert.deepEqual(paintWall(plan, { floor: "u" }, "#7c0016")!.floors.map((f) => f.wall_paint_outside ?? null), [null, "#7c0016"]);
  assert.equal(paintWall(plan, { house: "wall_paint_inside" }, "#7c0016")!.settings.wall_paint_inside, "#7c0016");
});

test("a room is found on its own floor, also when another floor has a room with the same ID", () => {
  const plan = house();
  plan.floors[1].rooms = [room("a")];
  assert.deepEqual(paintWall(plan, { floor: "u", room: "a" }, "#7c0016")!.floors.map((f) => f.rooms[0].wall_paint ?? null), [null, "#7c0016"]);
  assert.equal(paintWall(plan, { floor: "u", room: "b" }, "#7c0016"), null, "not looked for elsewhere");
});

test("a wall that is gone by the time the colour is chosen changes nothing", () => {
  const plan = house();
  plan.floors.pop();
  assert.equal(paintWall(plan, { floor: "u", room: "c" }, "#7c0016"), null);
  assert.equal(paintWall(plan, { floor: "u" }, "#7c0016"), null);
});
