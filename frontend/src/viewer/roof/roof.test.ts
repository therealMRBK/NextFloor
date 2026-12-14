import assert from "node:assert/strict";
import { Color } from "three";
import { test } from "node:test";
import { CHIMNEY_SHAPES, emptyBuilding, newFloor, type Building, type RoofSection, type Room } from "../../model.ts";
import { proposeChimney, proposeField } from "../../solar/placing.ts";
import { chimneyPlace, roofFaces, windowCorners } from "../../solar.ts";
import { buildRoof, pushModules, roofFloor, pushSection } from "../roof.ts";
import { GeoBuffer, LineBuffer } from "../geo.ts";
import { CHIMNEY_CAP, CHIMNEY_FLUE, CHIMNEY_STEEL_TOP, CHIMNEY_TOP, ROOF_TOP, WINDOW_GLASS } from "./palette.ts";

const room = (id: string, x0: number, z0: number, x1: number, z1: number): Room => ({ id, name: id, area_id: null, points: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], floor_material: "wood" });

function house(roof: Building["settings"]["roof"], floors: [string, number, Room[]][] = [["g", 0, [room("a", 0, 0, 10, 6)]]]): Building {
  const b = emptyBuilding();
  b.floors = floors.map(([id, elevation, rooms]) => ({ ...newFloor(id, id, elevation), height: 2.6, rooms }));
  b.settings = { ...b.settings, wall_exterior: 0.3, roof };
  return b;
}

const topOf = (buf: GeoBuffer) => Math.max(...buf.p.filter((_, i) => i % 3 === 1));
const section = (patch: Partial<RoofSection> = {}): RoofSection => ({ id: "s", x0: 0, z0: 0, x1: 10, z1: 6, shape: "gable", axis: "x", eave_a: 2.6, eave_b: 2.6, pitch_a: 35, pitch_b: 35, base: 2.6, overhang: 0.4, ...patch });

test("no roof gives no parts", () => {
  assert.deepEqual(buildRoof(house({ type: "none", pitch: 35, overhang: 0.4 })), []);
  assert.deepEqual(buildRoof(emptyBuilding()), []);
});

test("the roof sits on the highest floor with rooms", () => {
  const b = house({ type: "gable", pitch: 35, overhang: 0.4 }, [["g", 0, [room("a", 0, 0, 5, 5)]], ["u", 2.7, [room("b", 0, 0, 5, 5)]], ["empty", 5.4, []]]);
  assert.equal(roofFloor(b)?.id, "u");
  const [part] = buildRoof(b);
  assert.equal(part.floor.id, "u");
  assert.equal(part.base, 2.6);
});

test("a gable rises to half the roof's depth times its slope, with the ridge along the longer side", () => {
  const [part] = buildRoof(house({ type: "gable", pitch: 40, overhang: 0.5 }));
  const depth = 6 + 2 * 0.8;
  assert.ok(Math.abs(topOf(part.solid) - (depth / 2) * Math.tan((40 * Math.PI) / 180)) < 0.01);
  const ridgeLine = [...Array(part.lines.p.length / 6).keys()].find((s) => part.lines.p[s * 6 + 1] > 1 && part.lines.p[s * 6 + 4] === part.lines.p[s * 6 + 1] && part.lines.p[s * 6 + 2] === part.lines.p[s * 6 + 5])!;
  assert.ok(ridgeLine !== undefined, "a ridge line along x at constant z");
});

test("the ridge can run along the short side", () => {
  const along = (ridge?: "short") => {
    const [part] = buildRoof(house({ type: "gable", pitch: 40, overhang: 0.5, ridge }));
    return topOf(part.solid);
  };
  assert.ok(along("short") > along(undefined), "a longer span across means a higher ridge");
});

test("a flat roof is a slab of 25 cm with an outline", () => {
  const [part] = buildRoof(house({ type: "flat", pitch: 0, overhang: 0.4 }));
  assert.ok(Math.abs(topOf(part.solid) - 0.25) < 1e-9);
  assert.equal(part.lines.p.length / 6, 8);
});

test("sections: every shape draws something, and a canopy has glass instead of tiles", () => {
  for (const shape of ["gable", "hip", "halfhip", "pyramid", "mansard", "pent", "flat", "parapet"] as const) {
    const [part] = buildRoof(house({ type: "custom", pitch: 35, overhang: 0.4, sections: [section({ shape, pitch_a: shape === "mansard" ? 70 : 35, pitch_b: shape === "mansard" ? 70 : 35 })] }));
    assert.ok(part.solid.count > 0, shape);
  }
  const [canopy] = buildRoof(house({ type: "custom", pitch: 35, overhang: 0.4, sections: [section({ open: true, shape: "pent", pitch_a: 5, pitch_b: 5, overhang: 0.5 })] }));
  assert.ok(canopy.glass.count > 0);
  assert.equal(canopy.lift, false);
  assert.ok(canopy.solid.count > 0, "a frame of posts and beams");
});

test("sections are grouped by the floor they sit on, closed roofs before canopies", () => {
  const sections = [section({ id: "low", base: 2.6 }), section({ id: "canopy", open: true, shape: "pent" }), section({ id: "high", base: 5.3, eave_a: 5.3, eave_b: 5.3, x0: 0, x1: 5 })];
  const b = house({ type: "custom", pitch: 35, overhang: 0.4, sections }, [["g", 0, [room("a", 0, 0, 10, 6)]], ["u", 2.7, [room("b", 0, 0, 5, 6)]]]);
  const parts = buildRoof(b);
  assert.ok(parts.length >= 2);
  assert.equal(parts[parts.length - 1].lift, false, "the canopy part last");
  assert.ok(parts.some((p) => p.sections?.includes("high")));
});

test("tiny sections are ignored", () => {
  assert.deepEqual(buildRoof(house({ type: "custom", pitch: 35, overhang: 0.4, sections: [section({ x1: 0.05 })] })), []);
});

test("a dormer on a section opens the slope and adds its own roof", () => {
  const main = section({ id: "main" });
  const dormer = section({ id: "dormer", x0: 4, x1: 6, z0: 0, z1: 2.5, axis: "z", eave_a: 4, eave_b: 4, pitch_a: 35, pitch_b: 35, base: 3.5, dormer: true, overhang: 0.15 });
  const alone = buildRoof(house({ type: "custom", pitch: 35, overhang: 0.4, sections: [main] }))[0].solid.count;
  const both = buildRoof(house({ type: "custom", pitch: 35, overhang: 0.4, sections: [main, dormer] }))[0].solid.count;
  assert.ok(both > alone);
});

test("solar modules appear on the roof and a roof window draws its frame, glass and blind", () => {
  const b = house({ type: "gable", pitch: 35, overhang: 0.4 });
  const face = roofFaces(b)[1];
  const field = proposeField(face, "f");
  b.settings.roof.solar = [field];
  const without = buildRoof(house({ type: "gable", pitch: 35, overhang: 0.4 }))[0].solid.count;
  assert.ok(buildRoof(b)[0].solid.count > without);
  b.settings.roof.windows = [{ id: "w", face: face.key, u: 2, v: 1, w: null, h: null, cover: null, contact: null, tilt: null }];
  const closed = buildRoof(b, new Map([["w", { open: 0, tilt: 0, cover: 0 }]]))[0].solid.count;
  const shaded = buildRoof(b, new Map([["w", { open: 1, tilt: 0, cover: 1 }]]))[0].solid.count;
  assert.ok(closed > buildRoof(house({ type: "gable", pitch: 35, overhang: 0.4 }))[0].solid.count);
  assert.equal(shaded, closed + 2, "the blind adds one quad");
});

test("an open roof cut-out (#189) leaves a hole in the slope and draws no glass", () => {
  const plain = house({ type: "gable", pitch: 35, overhang: 0.4 });
  const face = roofFaces(plain)[1];
  const glass = (g: GeoBuffer) => g.c.some((_, i) => i % 3 === 0 && g.c[i] === WINDOW_GLASS.r && g.c[i + 1] === WINDOW_GLASS.g);
  // the area of the slope's upper face
  const topColor = new Color(ROOF_TOP);
  const top = (g: GeoBuffer) => {
    let sum = 0;
    for (let i = 0; i < g.p.length; i += 9) {
      if (Math.abs(g.c[i] - topColor.r) > 1e-6 || Math.abs(g.c[i + 1] - topColor.g) > 1e-6) continue;
      const [ax, ay, az, bx, by, bz, cx, cy, cz] = [...g.p.slice(i, i + 9)];
      const [ux, uy, uz, vx, vy, vz] = [bx - ax, by - ay, bz - az, cx - ax, cy - ay, cz - az];
      sum += Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) / 2;
    }
    return sum;
  };
  const win = (open: boolean) => {
    const b = house({ type: "gable", pitch: 35, overhang: 0.4 });
    b.settings.roof.windows = [{ id: "w", face: face.key, u: 2, v: 1, w: 2, h: 2, open }];
    return buildRoof(b)[0];
  };
  const [closed, cut] = [win(false), win(true)];
  assert.ok(glass(closed.solid) && !glass(cut.solid));
  const w = windowCorners(face, { id: "w", face: face.key, u: 2, v: 1, w: 2, h: 2 })!;
  const expected = Math.hypot(w[1][0] - w[0][0], w[1][2] - w[0][2]) * Math.hypot(w[3][0] - w[0][0], w[3][1] - w[0][1], w[3][2] - w[0][2]);
  assert.ok(Math.abs(top(closed.solid) - top(cut.solid) - expected) < 0.05, "the slope lost the window's area");
});

test("an open cut-out on a face that does not exist (a stale key) or a dormer front draws as before and does not crash", () => {
  for (const face of ["s2:a", "main:front"]) {
    const b = house({ type: "gable", pitch: 35, overhang: 0.4 });
    b.settings.roof.windows = [{ id: "w", face, u: 1, v: 1, w: 1, h: 1, open: true }];
    assert.doesNotThrow(() => buildRoof(b));
  }
});

test("the black and the blue module look differ, and modules use the part's level", () => {
  const b = house({ type: "gable", pitch: 35, overhang: 0.4 });
  const face = roofFaces(b)[1];
  const field = { ...proposeField(face, "f") };
  const black = new GeoBuffer();
  const blue = new GeoBuffer();
  pushModules(black, new LineBuffer(), face, field, 0);
  pushModules(blue, new LineBuffer(), face, { ...field, look: "blue" }, 0);
  assert.notDeepEqual(black.c.slice(0, 3), blue.c.slice(0, 3));
  const lowered = new GeoBuffer();
  pushModules(lowered, new LineBuffer(), face, field, 2);
  assert.ok(Math.abs(black.p[1] - lowered.p[1] - 2) < 1e-9);
});

test("a section's attic leaves the walls under the roof to the floor", () => {
  const solid = new GeoBuffer();
  const solidAttic = new GeoBuffer();
  pushSection(solid, new LineBuffer(), section({ base: 1.0, eave_a: 3, eave_b: 3 }), 0.4, 0);
  pushSection(solidAttic, new LineBuffer(), section({ base: 1.0, eave_a: 3, eave_b: 3 }), 0.4, 0, undefined, true);
  assert.ok(solid.count > solidAttic.count, "gable ends are drawn without an attic");
});

test("a chimney stands on the roof near the ridge and rises above it, in every shape", () => {
  const plain = house({ type: "gable", pitch: 35, overhang: 0.4 });
  const before = buildRoof(plain)[0];
  const b = house({ type: "gable", pitch: 35, overhang: 0.4 });
  const face = roofFaces(b)[0];
  const chimney = proposeChimney(face, "c");
  const place = chimneyPlace(face, chimney);
  assert.ok(place.high > place.low, "the roof slopes under it");
  assert.ok(place.high > 2.6 + 1.5, "near the ridge, well above the eave");
  for (const shape of CHIMNEY_SHAPES) {
    b.settings.roof.chimneys = [{ ...chimney, shape }];
    const part = buildRoof(b)[0];
    assert.ok(part.solid.count > before.solid.count, shape);
    assert.ok(topOf(part.solid) > topOf(before.solid), `${shape} rises above the ridge`);
  }
});

test("a roof colour repaints the top faces only, and no colour leaves the roof as it was (#317)", () => {
  const top = new Color(ROOF_TOP);
  const count = (buf: GeoBuffer, c: Color) => buf.c.filter((_, i) => i % 3 === 0 && buf.c[i] === c.r && buf.c[i + 1] === c.g && buf.c[i + 2] === c.b).length;
  const sections = house({ type: "custom", pitch: 35, overhang: 0.4, sections: [section(), section({ id: "t", shape: "flat", x0: 10, x1: 14 })] });
  for (const b of [house({ type: "gable", pitch: 35, overhang: 0.4 }), house({ type: "flat", pitch: 35, overhang: 0.4 }), sections]) {
    const [plain] = buildRoof(b);
    const [painted] = buildRoof(b, new Map(), "#8a3b2a");
    assert.deepEqual(buildRoof(b, new Map(), null)[0].solid.c, plain.solid.c);
    assert.ok(count(plain.solid, top) > 0);
    assert.equal(count(painted.solid, top), 0);
    assert.equal(count(painted.solid, new Color("#8a3b2a")), count(plain.solid, top));
    assert.equal(painted.solid.c.length, plain.solid.c.length);
  }
});

test("the roof colour also reaches a dormer section and a slope with an open roof window (#317)", () => {
  const top = new Color(ROOF_TOP);
  const painted = new Color("#37404a");
  const n = (g: GeoBuffer, c: Color) => g.c.filter((_, i) => i % 3 === 0 && g.c[i] === c.r && g.c[i + 1] === c.g && g.c[i + 2] === c.b).length;
  const dormer = section({ id: "dormer", x0: 4, x1: 6, z0: 0, z1: 2.5, axis: "z", eave_a: 4, eave_b: 4, base: 3.5, dormer: true, overhang: 0.15 });
  const plain = house({ type: "gable", pitch: 35, overhang: 0.4 });
  const open = house({ type: "gable", pitch: 35, overhang: 0.4 });
  open.settings.roof.windows = [{ id: "w", face: roofFaces(plain)[1].key, u: 2, v: 1, w: 2, h: 2, open: true }];
  for (const b of [house({ type: "custom", pitch: 35, overhang: 0.4, sections: [section({ id: "main" }), dormer] }), open]) {
    const before = buildRoof(b).reduce((sum, p) => sum + n(p.solid, top), 0);
    const after = buildRoof(b, new Map(), "#37404a");
    assert.ok(before > 0);
    assert.equal(after.reduce((sum, p) => sum + n(p.solid, top), 0), 0);
    assert.equal(after.reduce((sum, p) => sum + n(p.solid, painted), 0), before);
  }
});

test("a metal-clad chimney is metal under a thin cover plate a little wider than its shaft, with one flue and no brick cap", () => {
  const b = house({ type: "gable", pitch: 35, overhang: 0.4 });
  const before = buildRoof(b)[0];
  const face = roofFaces(b)[0];
  const chimney = { ...proposeChimney(face, "c"), shape: "clad" as const };
  b.settings.roof.chimneys = [chimney];
  const part = buildRoof(b)[0];
  // chimneys are drawn last: what follows the plain roof is the chimney
  const key = (rgb: number[]) => rgb.map((x) => x.toFixed(4)).join(",");
  const colour = (hex: number) => key(new Color(hex).toArray());
  const colours = new Set<string>();
  for (let i = before.solid.c.length; i < part.solid.c.length; i += 3) colours.add(key(part.solid.c.slice(i, i + 3)));
  assert.ok(colours.has(colour(CHIMNEY_STEEL_TOP)), "a metal top");
  assert.ok(colours.has(colour(CHIMNEY_FLUE)), "one flue opening");
  assert.ok(!colours.has(colour(CHIMNEY_TOP)) && !colours.has(colour(CHIMNEY_CAP)), "no brick and no brick cap");
  // across its width: the plate stands out a few centimetres past the 0.5 m shaft, and is thin
  const place = chimneyPlace(face, chimney);
  const points: { out: number; y: number }[] = [];
  for (let i = before.solid.p.length; i < part.solid.p.length; i += 3) {
    const [x, y, z] = part.solid.p.slice(i, i + 3);
    points.push({ out: Math.abs((x - place.center[0]) * place.along[0] + (z - place.center[1]) * place.along[1]), y });
  }
  const widest = Math.max(...points.map((p) => p.out));
  assert.ok(widest > 0.25 + 0.01 && widest < 0.25 + 0.06, `plate half width ${widest}`);
  const rim = points.filter((p) => p.out > 0.25 + 0.005).map((p) => p.y);
  assert.ok(Math.max(...rim) - Math.min(...rim) < 0.03, "a thin plate");
});
