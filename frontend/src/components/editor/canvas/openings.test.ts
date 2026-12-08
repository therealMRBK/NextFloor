import assert from "node:assert/strict";
import { test } from "node:test";
import { nothing, type TemplateResult } from "lit";
import { floorWalls } from "../../../geometry/walls.ts";
import { newFloor, type Opening, type Vec2 } from "../../../model.ts";
import { opening } from "../../../entities/fixtures.ts";
import type { EditorHost } from "../host.ts";
import type { CanvasContext } from "./context.ts";
import { openingsLayer } from "./openings.ts";

const scale = 100;
const ctx: CanvasContext = { host: {} as EditorHost, toScreen: (p) => [p[0] * scale, p[1] * scale], toWorld: (x, y) => [x / scale, y / scale], scale, floorId: null, redraw: () => {} };

/** A lit template written out as text, with its values in place. */
function text(part: unknown): string {
  if (part === nothing || part === null || part === undefined) return "";
  if (Array.isArray(part)) return part.map(text).join("");
  const t = part as TemplateResult;
  if (t && Array.isArray(t.strings)) return t.strings.map((s, i) => s + (i < t.values.length ? text(t.values[i]) : "")).join("");
  return String(part);
}

/** Every door arc in the editor plan of a 4 x 3 room with a 1.5 m door from x 0.25 to 1.75 in the top wall: where it is hinged (x, m) and its radius (m), west to east. */
function arcs(points: Vec2[], offset: number, extra: Partial<Opening>): { x: number; radius: number }[] {
  const f = newFloor("eg", "EG", 0);
  f.rooms.push({ id: "r1", name: "R", area_id: null, points, floor_material: "wood" });
  f.openings.push(opening("d", "r1", "door", { offset, width: 1.5, ...extra }));
  const out = text(openingsLayer(ctx, f, floorWalls(f, { wall_exterior: 0.3, wall_interior: 0.12 }), null));
  return [...out.matchAll(/M([\d.-]+) [\d.-]+L[\d.-]+ [\d.-]+A([\d.-]+) /g)].map((m) => ({ x: Number(m[1]) / scale, radius: +(Number(m[2]) / scale).toFixed(6) })).sort((a, b) => a.x - b.x);
}

test("the editor plan draws unequal door leaves where they meet, the main leaf at the hinge side, whichever way the room runs (#271)", () => {
  const along: Vec2[] = [[0, 0], [4, 0], [4, 3], [0, 3]];
  const back: Vec2[] = [[4, 0], [0, 0], [0, 3], [4, 3]];
  for (const [points, offset] of [[along, 1], [back, 3]] as const) {
    for (const swing of ["in", "out"] as const) {
      const radii = (extra: Partial<Opening>) => arcs(points, offset, { swing, ...extra }).map((a) => a.radius);
      assert.deepEqual(radii({ leaves: 2 }), [0.75, 0.75], "no split: two equal halves");
      assert.deepEqual(radii({ leaves: 2, split: 0.6, hinge: "left" }), [0.9, 0.6], "hinge left (west): the main leaf takes 60 % at the west end");
      assert.deepEqual(radii({ leaves: 2, split: 0.6, hinge: "right" }), [0.6, 0.9], "hinge right (east): the main leaf at the east end");
      assert.deepEqual(radii({ leaves: 1, split: 0.6 }), [1.5], "one leaf: the split does not apply");
    }
  }
});

/** Where the post of a 1.5 m window from x 0.25 to 1.75 in the top wall of a 4 x 3 room stands (x, m): the one line across the wall. */
function posts(points: Vec2[], offset: number, extra: Partial<Opening>): number[] {
  const f = newFloor("eg", "EG", 0);
  f.rooms.push({ id: "r1", name: "R", area_id: null, points, floor_material: "wood" });
  f.openings.push(opening("w", "r1", "window", { offset, width: 1.5, ...extra }));
  const out = text(openingsLayer(ctx, f, floorWalls(f, { wall_exterior: 0.3, wall_interior: 0.12 }), null));
  return [...out.matchAll(/x1=([\d.-]+) y1=([\d.-]+) x2=([\d.-]+) y2=([\d.-]+)/g)].filter((m) => Math.abs(Number(m[1]) - Number(m[3])) < 1e-6).map((m) => +(Number(m[1]) / scale).toFixed(6));
}

test("the editor plan puts the post of a two-sash window where the sashes meet, the main sash at the hinge side, as 3D does (#271)", () => {
  const along: Vec2[] = [[0, 0], [4, 0], [4, 3], [0, 3]];
  const back: Vec2[] = [[4, 0], [0, 0], [0, 3], [4, 3]];
  for (const [points, offset] of [[along, 1], [back, 3]] as const) {
    assert.deepEqual(posts(points, offset, { leaves: 2 }), [1], "no split: the middle");
    assert.deepEqual(posts(points, offset, { leaves: 2, split: 0.6, hinge: "left" }), [1.15], "hinge left (west): the main sash takes 60 % from the west end");
    assert.deepEqual(posts(points, offset, { leaves: 2, split: 0.6, hinge: "right" }), [0.85], "hinge right (east): from the east end");
    assert.deepEqual(posts(points, offset, { leaves: 1, split: 0.6 }), [], "one sash: no post");
  }
});
