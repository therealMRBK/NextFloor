import assert from "node:assert/strict";
import { test } from "node:test";
import { newFloor, type Floor, type Vec2 } from "../../model.ts";
import { buildFloorGeometry } from "./build.ts";
import { fadeMaterials } from "../scene/floor-motion.ts";
import { gapsOf, wallPaintOf } from "./solids.ts";

const room = { id: "r", name: "r", area_id: null, points: [[0, 0], [6, 0], [6, 4], [0, 4]] as Vec2[], floor_material: "oak" };
const window = { id: "o", room_id: "r", edge: 0, offset: 3, width: 1, type: "window", sill: 0.9, height: 1.2 } as Floor["openings"][number];
const floorWith = (openings: Floor["openings"]): Floor => ({ ...newFloor("f", "F", 0), height: 2.5, rooms: [room], openings });

/** The vertical faces across the wall at x (its triangles lie in the plane x = const), as [lowest, highest] y. */
function facesAt(floor: Floor, x: number, paint = false, roofUnder?: (x: number, z: number) => number) {
  const settings = { wall_paint_outside: "#aa0000" };
  const geo = buildFloorGeometry(floor, 0.3, 0.15, [], undefined, roofUnder, paint ? wallPaintOf(settings, floor) : undefined, false);
  const p = geo.walls.getAttribute("position");
  const c = geo.walls.getAttribute("color");
  const out: { y0: number; y1: number; z: number; red: boolean }[] = [];
  for (let i = 0; i < p.count; i += 3) {
    const xs = [0, 1, 2].map((k) => p.getX(i + k));
    if (xs.some((v) => Math.abs(v - x) > 1e-3)) continue;
    const ys = [0, 1, 2].map((k) => p.getY(i + k));
    const zs = [0, 1, 2].map((k) => p.getZ(i + k));
    if (Math.max(...zs) > 0.01) continue; // only the wall along z = 0
    out.push({ y0: Math.min(...ys), y1: Math.max(...ys), z: zs.reduce((a, b) => a + b, 0) / 3, red: c.getX(i) > 3 * c.getY(i) });
  }
  return out;
}

test("gapsOf: the heights a wall piece leaves open", () => {
  assert.deepEqual(gapsOf([[-0.2, 0.9], [2.1, 2.5]], -0.2, 2.5), [[0.9, 2.1]], "between sill and lintel");
  assert.deepEqual(gapsOf([[2, 2.5]], -0.2, 2.5), [[-0.2, 2]], "a door");
  assert.deepEqual(gapsOf([[-0.2, 2.5]], -0.2, 2.5), [], "a closed wall");
  assert.deepEqual(gapsOf([], 0, 2), [[0, 2]]);
});

test("a window is a hole in the wall: no faces across the wall above and below it, only the reveal", () => {
  for (const x of [2.5, 3.5]) {
    const faces = facesAt(floorWith([window]), x);
    assert.ok(faces.length > 0, "the reveal is there");
    for (const f of faces) assert.ok(f.y0 >= 0.9 - 1e-4 && f.y1 <= 2.1 + 1e-4, `a face from ${f.y0} to ${f.y1} lies inside the wall`);
    assert.ok(Math.abs(Math.min(...faces.map((f) => f.y0)) - 0.9) < 1e-4 && Math.abs(Math.max(...faces.map((f) => f.y1)) - 2.1) < 1e-4, "from the sill to the lintel");
  }
});

test("the reveal of an outer wall is painted like the outside on the outer half and like the room on the inner half", () => {
  const faces = facesAt(floorWith([window]), 2.5, true);
  assert.ok(faces.some((f) => f.z < -0.15) && faces.some((f) => f.z > -0.15));
  for (const f of faces) assert.equal(f.red, f.z < -0.15, `at z = ${f.z}`);
});

test("a roof clipped lintel keeps its exposed jamb end face", () => {
  const roof = (x: number) => 2.18 + (x - 3.5) * 0.4;
  const faces = facesAt(floorWith([window]), 3.5, false, roof);
  assert.ok(faces.some(({ y0, y1 }) => y0 <= 2.1 && y1 >= 2.17), "the exposed wall above the opening reaches the roof");
});

test("only fully opaque glass walls write depth", () => {
  const mat = () => ({ transparent: true, depthWrite: false, opacity: 1, needsUpdate: false });
  const names = ["floor", "wall", "frames", "blinds", "garage", "lamps", "pattern", "glow", "lines", "glass", "glassWall", "glassGarage", "halos", "cones", "screens"];
  const m = { ...Object.fromEntries(names.map((n) => [n, mat()])), ghosts: [] } as never as Parameters<typeof fadeMaterials>[0];
  fadeMaterials(m, 1, 0.2);
  assert.equal(m.glassWall.depthWrite, false);
  fadeMaterials(m, 1, 1);
  assert.equal(m.glassWall.depthWrite, true);
  fadeMaterials(m, 0.5, 1);
  assert.equal(m.glassWall.depthWrite, false, "a dimmed floor stays see-through");
});
