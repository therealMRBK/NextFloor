import assert from "node:assert/strict";
import { test } from "node:test";
import { newFloor, type Furniture, type Room } from "../../model.ts";
import { GeoBuffer, LineBuffer } from "../geo.ts";
import { appendConnectedStair, connectedStairs } from "./stair-context.ts";
import { buildFloorGeometry, stairHoles } from "./build.ts";

const room = (id: string, a: number, b: number): Room => ({
  id, name: id, area_id: null, points: [[a, 0], [b, 0], [b, 4], [a, 4]], floor_material: "wood",
});
const stair = (down = false): Furniture => ({
  id: "steps", type: "stairs", x: 4, z: 2, rotation: 0, w: 2, d: 3, h: 2.8, variant: null,
  stair: { down },
});
function floors() {
  const lower = newFloor("lower", "Lower", 0), upper = newFloor("upper", "Upper", 2.8);
  lower.rooms = [room("a", 0, 4), room("b", 4, 8)];
  upper.rooms = [room("c", 0, 4), room("d", 4, 8)];
  lower.furniture = [stair()];
  upper.furniture = [];
  return { lower, upper, all: [lower, upper] };
}

test("upstairs room views include the portion of a connected stair inside their outline", () => {
  const { lower, upper, all } = floors();
  for (const r of upper.rooms) {
    const stairs = connectedStairs(all, upper, [r]);
    assert.deepEqual(stairs.map((s) => s.piece.id), ["steps"]);
    assert.equal(stairs[0].floor, lower);
    const buf = new GeoBuffer(false, true), lines = new LineBuffer();
    appendConnectedStair(buf, lines, stairs[0], upper, [r]);
    assert.ok(buf.count > 0 && lines.p.length > 0);
    const xs = buf.p.filter((_, i) => i % 3 === 0);
    const ys = buf.p.filter((_, i) => i % 3 === 1);
    const min = r.id === "c" ? 0 : 4, max = r.id === "c" ? 4 : 8;
    assert.ok(xs.every((x) => x >= min - 1e-6 && x <= max + 1e-6));
    assert.ok(ys.some((y) => y < -0.5), "steps retain their height below the upper floor");
    const geo = buildFloorGeometry({ ...upper, rooms: [r] }, 0.24, 0.12, stairHoles(all, upper), [], undefined, undefined, false, undefined, stairs);
    assert.ok(geo.furnitureTris.some((t) => t.id === "steps" && t.end > t.start));
  }
  assert.deepEqual(connectedStairs(all, upper, [room("far", 12, 16)]), []);
});

test("downward stairs can be viewed from the floor they reach", () => {
  const { lower, upper, all } = floors();
  lower.furniture = [];
  upper.furniture = [stair(true)];
  const stairs = connectedStairs(all, lower, [lower.rooms[0]]);
  assert.equal(stairs.length, 1);
  const buf = new GeoBuffer(false, true);
  appendConnectedStair(buf, new LineBuffer(), stairs[0], lower, [lower.rooms[0]]);
  assert.ok(buf.p.some((v, i) => i % 3 === 1 && v > 0.5));
  upper.furniture[0].h = 1;
  assert.deepEqual(connectedStairs(all, lower, lower.rooms), [], "short stairs do not connect floors");
});
