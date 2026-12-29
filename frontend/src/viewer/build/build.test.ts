import assert from "node:assert/strict";
import { test } from "node:test";
import type { BufferGeometry } from "three";
import { generateWalls } from "../../geometry/walls.ts";
import { newFloor, offsetAt, type Floor, type Furniture, type Opening, type Room, type Vec2 } from "../../model.ts";
import { ALWAYS, CAP_OFFSET, CUT_OFFSET, LOWER_OFFSET } from "../geo.ts";
import { buildFloorGeometry, stairHoles } from "./build.ts";
import { bucketWalls, placeOpenings, roofLimits, wallHeight, wallTops } from "./placement.ts";
import { clipAlong, counterClockwise, outlineOf, subtractSpans } from "./outline.ts";
import { mountBase } from "../../packs.ts";

const OUTER = 0.3;
const INNER = 0.1;

const room = (id: string, x0: number, z0: number, x1: number, z1: number): Room => ({ id, name: id, area_id: null, points: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], floor_material: "wood" });
const floorOf = (rooms: Room[], openings: Opening[] = [], furniture: Furniture[] = []): Floor => ({ ...newFloor("f", "F", 0), height: 2.6, cut_height: 1.2, rooms, openings, furniture });
const opening = (type: "door" | "window", roomId: string, edge: number, offset: number, width = 1): Opening =>
  ({ id: `${type}${edge}`, room_id: roomId, edge, offset, width, type, sill: type === "door" ? 0 : 0.9, height: type === "door" ? 2.05 : 1.3, hinge: "left", leaves: 1, swing: "in", cover: null, contact: null, contact2: null, tilt: null }) as Opening;
const near = (a: number, b: number, eps = 1e-6) => assert.ok(Math.abs(a - b) < eps, `${a} vs ${b}`);

type Seg = { from: number[]; to: number[]; fold: number };
const segments = (g: BufferGeometry): Seg[] => {
  const p = g.getAttribute("position").array;
  const f = g.getAttribute("fold").array;
  return Array.from({ length: p.length / 6 }, (_, s) => ({ from: [p[s * 6], p[s * 6 + 1], p[s * 6 + 2]], to: [p[s * 6 + 3], p[s * 6 + 4], p[s * 6 + 5]], fold: f[s * 2] }));
};
const triangles = (g: BufferGeometry) => g.getAttribute("position").count / 3;
const horizontal = (s: Seg, y: number) => Math.abs(s.from[1] - y) < 1e-6 && Math.abs(s.to[1] - y) < 1e-6; // positions are 32-bit floats
const length = (s: Seg) => Math.hypot(s.to[0] - s.from[0], s.to[2] - s.from[2]);

test("walls fall into buckets: all interior walls in one, exterior walls by the direction they face", () => {
  const { walls } = generateWalls([room("a", 0, 0, 4, 3), room("b", 4, 0, 8, 3)], { exterior: OUTER, interior: INNER });
  const { buckets, wallBucket } = bucketWalls(walls);
  const interior = walls.filter((w) => !w.exterior);
  assert.equal(new Set(interior.map((w) => wallBucket.get(w))).size, 1);
  const outside = walls.filter((w) => w.exterior);
  assert.equal(buckets.filter((b) => b === null).length, 1);
  assert.ok(new Set(outside.map((w) => wallBucket.get(w))).size >= 3, "north, south, east and west");
  for (const b of buckets) if (b) near(Math.hypot(b[0], b[1]), 1);
  assert.equal(buckets.length, new Set([...wallBucket.values()]).size);
});

test("a wall stands at the floor height, a low wall keeps its own height, a tall room's wall rises above the floor", () => {
  const { walls } = generateWalls([room("a", 0, 0, 4, 3)], { exterior: OUTER, interior: INNER });
  assert.equal(wallHeight(walls[0], 2.6), 2.6);
  assert.equal(wallHeight({ ...walls[0], height: 1 }, 2.6), 1);
  assert.equal(wallHeight({ ...walls[0], height: 5 }, 2.6), 5);
});

test("roof limits: the top of a wall is its height unless a lower roof is above", () => {
  const free = roofLimits(undefined);
  assert.equal(free.topAt(0, 0, 2.6), 2.6);
  assert.equal(free.lowestTop([0, 0], [1, 0], 0, 3, 2.6), 2.6);
  const under = roofLimits((x) => (x < 2 ? 1.8 : null));
  assert.equal(under.topAt(1, 0, 2.6), 1.8);
  assert.equal(under.topAt(3, 0, 2.6), 2.6);
  assert.equal(roofLimits(() => 0.01).topAt(0, 0, 2.6), 0.05, "never below 5 cm");
  assert.equal(under.lowestTop([0, 0], [1, 0], 0, 4, 2.6), 1.8);
});

test("an opening is placed on its wall: width, side of the room, sill and top", () => {
  const f = floorOf([room("a", 0, 0, 6, 4)], [opening("window", "a", 0, 3, 1.2), opening("door", "a", 3, 2, 0.9)]);
  const { walls } = generateWalls(f.rooms, { exterior: OUTER, interior: INNER });
  const { wallBucket } = bucketWalls(walls);
  const { openings, spans } = placeOpenings(f, walls, wallBucket, roofLimits(undefined));
  assert.equal(openings.length, 2);
  const win = openings.find((o) => o.opening.type === "window")!;
  near(win.width, 1.2);
  near(win.sill, 0.9);
  near(win.top, 2.2);
  assert.equal(win.exterior, true);
  // the room is on the side the wall's normal points to
  const towardsCentre = [3 - win.start[0], 2 - win.start[1]];
  assert.ok(win.toRoom[0] * towardsCentre[0] + win.toRoom[1] * towardsCentre[1] > 0);
  assert.equal([...spans.values()].flat().length, 2);
  for (const list of spans.values()) for (const sp of list) assert.ok(sp.s1 - sp.s0 > 0.85);
});

test("an opening wider than its wall is shortened, one with no wall is dropped", () => {
  const f = floorOf([room("a", 0, 0, 2, 2)], [opening("window", "a", 0, 1, 5), opening("window", "ghost", 0, 1)]);
  const { walls } = generateWalls(f.rooms, { exterior: OUTER, interior: INNER });
  const { openings } = placeOpenings(f, walls, bucketWalls(walls).wallBucket, roofLimits(undefined));
  assert.equal(openings.length, 1);
  assert.ok(openings[0].width <= 2 + 1e-9);
});

test("under a roof an opening's top stays below the roof", () => {
  const f = floorOf([room("a", 0, 0, 6, 4)], [opening("window", "a", 0, 3, 1.2)]);
  const { walls } = generateWalls(f.rooms, { exterior: OUTER, interior: INNER });
  const { openings } = placeOpenings(f, walls, bucketWalls(walls).wallBucket, roofLimits(() => 1.6));
  assert.ok(openings[0].top <= 1.6 - 0.02 + 1e-9);
  assert.ok(openings[0].sill <= openings[0].top - 0.1 + 1e-9);
});

test("a polygon is clipped between two lines across a wall's axis", () => {
  const square: Vec2[] = [[0, 0], [4, 0], [4, 1], [0, 1]];
  const piece = clipAlong(square, [0, 0], [1, 0], 1, 3);
  assert.deepEqual(piece.map((p) => p[0]).sort(), [1, 1, 3, 3]);
  assert.equal(clipAlong(square, [0, 0], [1, 0], -Infinity, Infinity).length, 4);
  assert.equal(clipAlong(square, [0, 0], [1, 0], 5, 6).length, 0);
  assert.equal(clipAlong(square, [0, 0], [1, 0], -Infinity, 2).length, 4);
});

test("a ring is turned counter-clockwise", () => {
  const ring: Vec2[] = [[0, 0], [0, 1], [1, 1], [1, 0]];
  assert.deepEqual(counterClockwise(ring), [...ring].reverse());
  assert.equal(counterClockwise([...ring].reverse()).length, 4);
});

test("a single room has corner lines at all eight corners of its walls' outline", () => {
  const f = floorOf([room("a", 0, 0, 4, 3)]);
  const g = buildFloorGeometry(f, OUTER, INNER);
  const { walls } = generateWalls(f.rooms, { exterior: OUTER, interior: INNER });
  assert.equal(outlineOf(walls, walls.flatMap((w) => w.footprint)).corners.length, 8);
  const verticals = segments(g.lines).filter((s) => Math.abs(s.from[0] - s.to[0]) < 1e-9 && Math.abs(s.from[2] - s.to[2]) < 1e-9);
  assert.ok(verticals.length >= 8);
});

test("a straight outer face across a T-joint gets no corner line", () => {
  const { walls } = generateWalls([room("a", 0, 0, 4, 3), room("b", 4, 0, 8, 3)], { exterior: OUTER, interior: INNER });
  const outline = outlineOf(walls, walls.flatMap((w) => w.footprint));
  const onTopFace = outline.corners.filter((c) => Math.abs(c.p[0] - 4) < 1e-6 && c.p[1] < -0.1);
  assert.equal(onTopFace.length, 0);
});

test("the baked shadow covers wall faces inside rooms and nothing outside", () => {
  const g = buildFloorGeometry(floorOf([room("a", 0, 0, 4, 3)]), OUTER, INNER);
  const p = Array.from(g.shadow.getAttribute("position").array);
  const xs = p.filter((_, i) => i % 3 === 0);
  const zs = p.filter((_, i) => i % 3 === 2);
  assert.ok(Math.min(...xs) >= -1e-6 && Math.max(...xs) <= 4 + 1e-6, "inside the room");
  assert.ok(Math.min(...zs) >= -1e-6 && Math.max(...zs) <= 3 + 1e-6);
  assert.ok(triangles(g.shadow) >= 8);
});

test("a door interrupts the base line and the shadow; a window does not", () => {
  const plain = buildFloorGeometry(floorOf([room("a", 0, 0, 6, 4)]), OUTER, INNER);
  const withDoor = buildFloorGeometry(floorOf([room("a", 0, 0, 6, 4)], [opening("door", "a", 0, 3, 1)]), OUTER, INNER);
  const withWindow = buildFloorGeometry(floorOf([room("a", 0, 0, 6, 4)], [opening("window", "a", 0, 3, 1)]), OUTER, INNER);
  const baseLength = (g: ReturnType<typeof buildFloorGeometry>) => segments(g.lines).filter((s) => horizontal(s, 0.004)).reduce((sum, s) => sum + length(s), 0);
  assert.ok(baseLength(plain) - baseLength(withDoor) > 0.9);
  near(baseLength(plain), baseLength(withWindow), 1e-6);
  assert.ok(triangles(plain.shadow) < triangles(withDoor.shadow) + 4);
  const strip = (g: ReturnType<typeof buildFloorGeometry>) => Array.from(g.shadow.getAttribute("position").array).filter((_, i) => i % 3 === 0);
  assert.ok(strip(withDoor).length > 0);
});

test("a window above the cut height keeps the cut line, one across it interrupts it", () => {
  const cutLine = (g: ReturnType<typeof buildFloorGeometry>) => segments(g.lines).filter((s) => horizontal(s, 1.2) && s.fold >= CUT_OFFSET && s.fold < LOWER_OFFSET);
  const high = { ...opening("window", "a", 0, 3, 1), sill: 1.5, height: 0.8 };
  const across = opening("window", "a", 0, 3, 1);
  const total = (g: ReturnType<typeof buildFloorGeometry>) => cutLine(g).reduce((sum, s) => sum + length(s), 0);
  const plain = total(buildFloorGeometry(floorOf([room("a", 0, 0, 6, 4)]), OUTER, INNER));
  near(total(buildFloorGeometry(floorOf([room("a", 0, 0, 6, 4)], [high]), OUTER, INNER)), plain, 1e-6);
  assert.ok(plain - total(buildFloorGeometry(floorOf([room("a", 0, 0, 6, 4)], [across]), OUTER, INNER)) > 0.9);
});

test("an opening makes the wall around it: pieces beside, below and above, but none in the opening", () => {
  const plain = triangles(buildFloorGeometry(floorOf([room("a", 0, 0, 6, 4)]), OUTER, INNER).walls);
  const holed = triangles(buildFloorGeometry(floorOf([room("a", 0, 0, 6, 4)], [opening("window", "a", 0, 3, 1)]), OUTER, INNER).walls);
  assert.ok(holed > plain, "a window cuts the wall into more pieces");
});

test("furniture is built into the walls buffer with its triangle range; lamps are left to the viewer", () => {
  const sofa: Furniture = { id: "s", type: "sofa", x: 3, z: 2, rotation: 0, w: 2, d: 0.9, h: 0.8, variant: null, entity: null, power: null };
  const lamp: Furniture = { ...sofa, id: "l", type: "lamp_ceiling" };
  const g = buildFloorGeometry(floorOf([room("a", 0, 0, 6, 4)], [], [sofa, lamp]), OUTER, INNER);
  assert.deepEqual(g.furnitureTris.map((t) => t.id), ["s"]);
  assert.ok(g.furnitureTris[0].end > g.furnitureTris[0].start);
  assert.equal(g.furnitureTris[0].end <= triangles(g.walls), true);
});

test("furniture reaching above the cut height is cut with the walls", () => {
  const wardrobe: Furniture = { id: "w", type: "wardrobe", x: 3, z: 2, rotation: 0, w: 1, d: 0.6, h: 2.2, variant: null, entity: null, power: null };
  const g = buildFloorGeometry(floorOf([room("a", 0, 0, 6, 4)], [], [wardrobe]), OUTER, INNER);
  const folds = Array.from(g.walls.getAttribute("fold").array);
  assert.ok(folds.some((f) => f >= 64), "pieces above the cut fold away");
  assert.ok(folds.includes(ALWAYS));
});

test("a floor opening cuts a hole into the room floor and gets a rim line", () => {
  const f = floorOf([room("a", 0, 0, 6, 4)]);
  const whole = buildFloorGeometry(f, OUTER, INNER);
  const holed = buildFloorGeometry(f, OUTER, INNER, [[[1, 1], [2, 1], [2, 2], [1, 2]]]);
  assert.equal(whole.holes.length, 0);
  assert.equal(holed.holes.length, 1);
  assert.ok(triangles(holed.floor) > triangles(whole.floor));
  assert.ok(segments(holed.lines).length > segments(whole.lines).length);
});

test("every room gets a range of floor triangles for picking, with its colour", () => {
  const g = buildFloorGeometry(floorOf([room("a", 0, 0, 3, 3), { ...room("b", 3, 0, 6, 3), floor_material: "tiles" }]), OUTER, INNER);
  assert.deepEqual(g.roomTris.map((r) => r.roomId), ["a", "b"]);
  assert.ok(g.roomTris.every((r) => r.end > r.start));
  assert.notEqual(g.roomTris[0].color, g.roomTris[1].color);
});

test("stairs and stairwells cut holes into the floor above", () => {
  const stairs: Furniture = { id: "st", type: "stairs", x: 2, z: 2, rotation: 0, w: 1, d: 3, h: 2.6, variant: null, entity: null, power: null };
  const lower = { ...floorOf([room("a", 0, 0, 6, 4)], [], [stairs]), id: "g", elevation: 0 };
  const upper = { ...floorOf([room("b", 0, 0, 6, 4)]), id: "u", elevation: 2.7 };
  assert.equal(stairHoles([lower, upper], upper).length, 1);
  assert.equal(stairHoles([lower, upper], lower).length, 0);
  const well: Furniture = { ...stairs, id: "w", type: "stairwell", h: 0.1 };
  const withWell = { ...upper, furniture: [well] };
  assert.equal(stairHoles([lower, withWell], withWell).length, 1, "a stairwell on its own floor");
  assert.equal(stairHoles([lower, { ...withWell, furniture: [well, { ...well, id: "w2", x: 2.5 }] }], { ...withWell, furniture: [well, { ...well, id: "w2", x: 2.5 }] }).length, 1, "overlapping ones merge");
});

test("subtracting spans from an edge leaves the free parts, in the edge's direction", () => {
  const { walls } = generateWalls([room("a", 0, 0, 6, 4)], { exterior: OUTER, interior: INNER });
  const outline = outlineOf(walls, walls.flatMap((w) => w.footprint));
  const edge = outline.edges.find((e) => Math.abs(e.a[1] - e.b[1]) < 1e-9 && Math.abs(Math.abs(e.a[0] - e.b[0]) - 6) < 0.7)!;
  const fake = (s0: number, s1: number) => ({ s0, s1, sill: 0, top: 2, info: {} as never });
  assert.equal(subtractSpans(edge, []).length, 1);
  const parts = subtractSpans(edge, [fake(2, 3)]);
  assert.equal(parts.length, 2);
  const total = parts.reduce((sum, [a, b]) => sum + Math.hypot(b[0] - a[0], b[1] - a[1]), 0);
  near(total, Math.hypot(edge.b[0] - edge.a[0], edge.b[1] - edge.a[1]) - 1, 1e-6);
  assert.equal(subtractSpans(edge, [fake(-10, 100)]).length, 0, "everything covered");
});

test("a sloping wall: its top follows the slope, above the floor height too; openings stay under it", () => {
  const sloped: Room = { ...room("a", 0, 0, 4, 3), wall_heights: [null, 2.5, null, null], wall_slopes: [null, 4.7, null, null] };
  const f = floorOf([sloped]);
  const { walls } = generateWalls(f.rooms, { exterior: OUTER, interior: INNER });
  const wall = walls.find((w) => Math.abs(w.a[0] - 4) < 1e-6 && Math.abs(w.b[0] - 4) < 1e-6)!;
  assert.equal(wallHeight(wall, 2.6), 4.7, "the highest point counts, even above the floor height");
  const [lowEnd, highEnd] = wall.a[1] < wall.b[1] ? [wall.a, wall.b] : [wall.b, wall.a];
  const tops = wallTops(wall, 2.6, roofLimits(undefined));
  near(tops.topAt(lowEnd[0], lowEnd[1]), 2.5);
  near(tops.topAt(highEnd[0], highEnd[1]), 4.7);
  near(tops.topAt((lowEnd[0] + highEnd[0]) / 2, (lowEnd[1] + highEnd[1]) / 2), 3.6);
  near(tops.lowestTop(0, 3), 2.5);
  // a roof lower than the slope still wins
  near(wallTops(wall, 2.6, roofLimits(() => 3)).topAt(highEnd[0], highEnd[1]), 3);
  // a window near the high end may be taller than one near the low end
  const windowOf = (offset: number) => ({ ...opening("window", "a", 1, offset, 0.8), sill: 1, height: 2.5 }) as Opening;
  const { openings } = placeOpenings({ ...f, openings: [windowOf(0.5), windowOf(2.5)] }, walls, bucketWalls(walls).wallBucket, roofLimits(undefined));
  const [first, second] = openings;
  assert.ok(first.top < second.top, "the one at the high end reaches higher");
  assert.ok(first.top <= 2.6 + 1e-6 && second.top <= 4.7);
  // and the walls build without error
  const geo = buildFloorGeometry(f, OUTER, INNER);
  const ys = Array.from(geo.walls.getAttribute("position").array).filter((_, i) => i % 3 === 1);
  assert.ok(Math.max(...ys) > 4.6, "the wall is drawn up to its high end");
});

test("a wall whose roof crosses the cut plane keeps its sloped top and the part above the cut (#413)", () => {
  const floor = { ...floorOf([room("attic", 0, 0, 6, 4)]), cut_height: 1.13 };
  const cut = floor.cut_height;
  for (const [towardsRoof, crossing] of [
    [(_x: number, z: number) => z, -0.15],
    [(x: number, _z: number) => x, 3.03],
  ] as const) {
    const roof = (x: number, z: number) => cut + 0.75 * (towardsRoof(x, z) - crossing);
    const geometry = buildFloorGeometry(floor, OUTER, INNER, [], [], roof).walls;
    const pos = geometry.getAttribute("position"), folds = geometry.getAttribute("fold");
    let lowRoofArea = 0, highRoofArea = 0, cutArea = 0, upperSides = 0;
    for (let i = 0; i < pos.count; i += 3) {
      const [a, b, c] = [i, i + 1, i + 2].map((j) => [pos.getX(j), pos.getY(j), pos.getZ(j)]);
      const q = [a, b, c];
      if (!q.every(([x, , z]) => x > 2.4 && x < 3.8 && z > -0.301 && z < 0.001)) continue;
      const area = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]);
      const fold = folds.getX(i);
      if (area < 1e-6) {
        if (fold < CUT_OFFSET && q.some(([, y]) => y > cut + 1e-3)) upperSides++;
        continue;
      }
      if (fold >= CAP_OFFSET) {
        cutArea += area;
        // The horizontal cap only closes the side whose slope extends above the cut.
        for (const [x, y, z] of q) {
          near(y, cut);
          assert.ok(towardsRoof(x, z) >= crossing - 1e-6);
        }
      } else {
        for (const [x, y, z] of q) near(y, roof(x, z));
        if (fold >= LOWER_OFFSET) lowRoofArea += area;
        else highRoofArea += area;
      }
    }
    assert.ok(lowRoofArea > 0 && highRoofArea > 0 && upperSides > 0);
    near(cutArea, highRoofArea);
  }
});

test("the roof clips the eave on the outside even when the wall axis reaches full height (#413)", () => {
  const floor = { ...floorOf([room("attic", 0, 0, 6, 4)]), cut_height: 2.5 };
  const walls = buildFloorGeometry(floor, OUTER, INNER, [], [], (_x, z) => 2.65 + 0.75 * z).walls;
  const pos = walls.getAttribute("position");
  const height = (z: number) => Math.max(...Array.from({ length: pos.count }, (_, i) =>
    pos.getX(i) > 1 && pos.getX(i) < 5 && Math.abs(pos.getZ(i) - z) < 1e-6 ? pos.getY(i) : -Infinity,
  ));
  near(height(-OUTER), 2.425);
  near(height(0), floor.height);
});

test("a room on its own level: its floor, its walls' bottom and its doors move with it (#57)", () => {
  const hall = { ...room("h", 0, 0, 3, 3), floor_offset: -0.39 };
  const living = room("l", 3, 0, 7, 3);
  const floor = { ...newFloor("g", "G", 0), rooms: [hall, living], openings: [{ id: "d", room_id: "h", edge: 3, offset: 1.5, width: 1, type: "door", sill: 0, height: 2.1, hinge: "left", leaves: 1, swing: "in", cover: null, contact: null, contact2: null, tilt: null } as Opening] };
  const walls = generateWalls(floor.rooms, { exterior: OUTER, interior: INNER }).walls;
  const { openings } = placeOpenings(floor, walls, new Map(walls.map((w, i) => [w, i])), roofLimits(undefined));
  assert.equal(openings[0].sill, -0.39);
  assert.ok(Math.abs(openings[0].top - (2.1 - 0.39)) < 1e-9);
  assert.equal(offsetAt(floor, 1, 1), -0.39);
  assert.equal(offsetAt(floor, 5, 1), 0);
  assert.equal(mountBase(floor, { type: "sofa", x: 1, z: 1, h: 0.8 }), -0.39);
});

test("the floor of a room on its own level is drawn at its level, with the step to the rooms around it", () => {
  const hall = { ...room("h", 0, 0, 3, 3), floor_offset: -0.39 };
  const floor = { ...newFloor("g", "G", 0), rooms: [hall, room("l", 3, 0, 7, 3)] };
  const g = buildFloorGeometry(floor, OUTER, INNER, []);
  const pos = g.floor.getAttribute("position");
  const hallTris = g.roomTris.find((r) => r.roomId === "h")!;
  for (let i = hallTris.start * 3; i < hallTris.end * 3; i++) assert.ok(Math.abs(pos.getY(i) + 0.39) < 1e-6);
  const living = g.roomTris.find((r) => r.roomId === "l")!;
  assert.ok(Math.abs(pos.getY(living.start * 3)) < 1e-6);
});

// #256: a split level (higher rooms at 0, lower ones at -1.15) drew the step around every lowered room, also along the line
// to a neighbour on the same level, where it stood as a black wall across doors and "no wall" boundaries
test("the step of a lowered room is drawn only towards rooms of another level (#256)", () => {
  const a = { ...room("a", 0, 0, 4, 3), floor_offset: -1.15 };
  const b = { ...room("b", 4, 0, 8, 3), floor_offset: -1.15 };
  const c = room("c", 8, 0, 12, 3);
  const pos = buildFloorGeometry(floorOf([a, b, c]), OUTER, INNER, []).floor.getAttribute("position");
  // triangles of a vertical face on the line x, reaching up to the floor's level (y = 0)
  const stepAt = (x: number) => {
    let n = 0;
    for (let t = 0; t < pos.count; t += 3) {
      const v = [0, 1, 2].map((i) => [pos.getX(t + i), pos.getY(t + i)]);
      if (v.every(([vx]) => Math.abs(vx - x) < 1e-6) && v.some(([, vy]) => Math.abs(vy) < 1e-6)) n++;
    }
    return n;
  };
  assert.equal(stepAt(4), 0, "same level: no face between a and b");
  assert.ok(stepAt(8) > 0, "b to the higher room c: the step");
  assert.ok(stepAt(0) > 0, "outer edge keeps its step");
});

test("a room nested on the same side of the line does not hide the step to the room beyond it (#256)", () => {
  const big = { ...room("l", 0, 0, 6, 4), floor_offset: -1.15 };
  const niche = { ...room("w", 0, 0, 2, 1), floor_offset: -1.15 };
  const high = room("m", 0, -3, 6, 0);
  const pos = buildFloorGeometry(floorOf([big, niche, high]), OUTER, INNER, []).floor.getAttribute("position");
  // the step along z = 0 must cover x 0..6 (a niche inside the big room leaves no 2 m hole)
  const xs: number[] = [];
  for (let t = 0; t < pos.count; t += 3) {
    const v = [0, 1, 2].map((i) => [pos.getX(t + i), pos.getY(t + i), pos.getZ(t + i)]);
    if (v.every(([, , z]) => Math.abs(z) < 1e-6) && v.some(([, y]) => Math.abs(y) < 1e-6)) xs.push(...v.map(([x]) => x));
  }
  assert.ok(Math.min(...xs) < 0.01 && Math.max(...xs) > 5.99);
});

test("between a lowered and a higher lowered room the step spans just the difference (#256)", () => {
  const a = { ...room("a", 0, 0, 4, 3), floor_offset: -1.15 };
  const b = { ...room("b", 4, 0, 8, 3), floor_offset: -0.4 };
  const pos = buildFloorGeometry(floorOf([a, b]), OUTER, INNER, []).floor.getAttribute("position");
  const ys: number[] = [];
  for (let t = 0; t < pos.count; t += 3) if ([0, 1, 2].every((i) => Math.abs(pos.getX(t + i) - 4) < 1e-6)) for (let i = 0; i < 3; i++) ys.push(pos.getY(t + i));
  assert.ok(ys.some((y) => Math.abs(y + 0.4) < 1e-6) && ys.every((y) => y <= -0.4 + 1e-6), "never above the higher floor");
});

test("floor openings follow the room level and close its raised plinth (#392)", () => {
  const hole: Vec2[] = [[1, 1], [3, 1], [3, 2], [1, 2]];
  for (const [level, bottom] of [[0, -0.2], [0.17, -0.03], [0.4, 0], [-0.39, -0.59]]) {
    const floor = floorOf([{ ...room("r", 0, 0, 4, 3), floor_offset: level }]);
    const g = buildFloorGeometry(floor, OUTER, INNER, [hole]);
    const pos = g.floor.getAttribute("position");
    const inside = (x: number, z: number) => x > 0.9 && x < 3.1 && z > 0.9 && z < 2.1;
    const faces: number[][] = [];
    for (let t = 0; t < pos.count; t += 3) {
      const vertices = [0, 1, 2].map((i) => [pos.getX(t + i), pos.getY(t + i), pos.getZ(t + i)]);
      if (!vertices.every(([x, , z]) => inside(x, z))) continue;
      const ys = vertices.map(([, y]) => y);
      if (Math.max(...ys) - Math.min(...ys) > 0.001) faces.push(ys);
    }
    assert.equal(faces.length, 8, "the opening has two side triangles per edge");
    for (const ys of faces) {
      near(Math.max(...ys), level);
      near(Math.min(...ys), bottom);
    }
    const lines = g.lines.getAttribute("position");
    const rimYs: number[] = [];
    for (let i = 0; i < lines.count; i++) {
      if (inside(lines.getX(i), lines.getZ(i))) rimYs.push(lines.getY(i));
    }
    assert.equal(rimYs.length, 16, "the opening has an upper and lower rim");
    near(Math.min(...rimYs), bottom);
    near(Math.max(...rimYs), level + 0.006);
  }
});

test("a stair under the line between two rooms upstairs opens both of them (#116)", () => {
  const stairs: Furniture = { id: "st", type: "stairs", x: 3, z: 2, rotation: 0, w: 2, d: 2.6, h: 2.8, variant: null, entity: null, power: null };
  const lower = { ...floorOf([room("a", 0, 0, 6, 4)], [], [stairs]), id: "g", elevation: 0 };
  const upper = { ...floorOf([room("b", 0, 0, 2.5, 4), room("c", 2.5, 0, 6, 4)]), id: "u", elevation: 2.6 };
  const holes = stairHoles([lower, upper], upper);
  assert.equal(holes.length, 1);
  const cut = buildFloorGeometry(upper, OUTER, INNER, holes).holes;
  assert.equal(cut.length, 2, "one part in each room");
  // the parts together cover the stair (2 x 2.6 m), less the few millimetres each is moved in from its edges
  const area = (r: [number, number][]) => Math.abs(r.reduce((s, p, i) => s + p[0] * r[(i + 1) % r.length][1] - r[(i + 1) % r.length][0] * p[1], 0) / 2);
  assert.ok(Math.abs(cut.reduce((s, r) => s + area(r as [number, number][]), 0) - 5.2) < 0.05);
});

test("the baked shadow of a raised room lies on its own floor, not under it (#131)", () => {
  const raised = { ...room("a", 0, 0, 4, 3), floor_offset: 0.305 };
  const g = buildFloorGeometry(floorOf([raised, room("b", 4, 0, 8, 3)]), OUTER, INNER);
  const p = Array.from(g.shadow.getAttribute("position").array);
  const ys = p.filter((_, i) => i % 3 === 1);
  assert.ok(ys.some((y) => Math.abs(y - 0.307) < 1e-6), "shadow on the raised floor");
  assert.ok(ys.some((y) => Math.abs(y - 0.002) < 1e-6), "shadow on the level floor");
});

test("a window can swap its inside and outside by hand (#213)", () => {
  const f = floorOf([room("a", 0, 0, 4, 3)], [opening("window", "a", 0, 2)]);
  const { walls } = generateWalls(f.rooms, { exterior: OUTER, interior: INNER });
  const place = (fl: Floor) => placeOpenings(fl, walls, bucketWalls(walls).wallBucket, roofLimits()).openings[0];
  // the bottom edge (z = 0): the room lies at +z
  assert.ok(place(f).toRoom[1] > 0);
  const flipped = place({ ...f, openings: [{ ...f.openings[0], swing: "out" }] });
  assert.ok(flipped.toRoom[1] < 0);
  near(flipped.faceRoom, place(f).faceOut);
});

test("a window in a free wall faces the room beside it, whichever way the wall was drawn (#213)", () => {
  for (const [a, b] of [[[0, 3.5], [4, 3.5]], [[4, 3.5], [0, 3.5]]] as [Vec2, Vec2][]) {
    const f: Floor = { ...floorOf([room("a", 0, 0, 4, 3)]), walls: [{ id: "fw", a, b, thickness: 0.2 }] };
    f.openings = [{ ...opening("window", "a", 0, 2), wall: "fw" }];
    const { walls } = generateWalls(f.rooms, { exterior: OUTER, interior: INNER }, f.walls);
    const info = placeOpenings(f, walls, bucketWalls(walls).wallBucket, roofLimits()).openings[0];
    assert.ok(info.toRoom[1] < 0, `drawn ${a} → ${b}: toRoom ${info.toRoom}`);
  }
});

test("a door between two rooms drawn a little apart goes through both walls (#247)", () => {
  for (const gap of [0.02, 0.1, 0.25]) {
    const f = floorOf([room("a", 0, 0, 4, 3), room("b", 4 + gap, 0, 8, 3)], [opening("door", "a", 1, 1.5)]);
    const { walls } = generateWalls(f.rooms, { exterior: 0.26, interior: INNER });
    const { spans } = placeOpenings(f, walls, bucketWalls(walls).wallBucket, roofLimits());
    const cut = walls.filter((w) => Math.abs(w.a[0] - w.b[0]) < 1e-6 && w.a[0] > 3.9 && w.a[0] < 4.4 && (spans.get(w) ?? []).length > 0);
    assert.equal(cut.length, 2, `gap ${gap}: ${cut.length} walls cut`);
    for (const w of cut) near(spans.get(w)![0].s1 - spans.get(w)![0].s0, 1, 1e-6);
  }
  // a wall further away is left alone
  const f = floorOf([room("a", 0, 0, 4, 3), room("b", 5, 0, 8, 3)], [opening("door", "a", 1, 1.5)]);
  const { walls } = generateWalls(f.rooms, { exterior: 0.26, interior: INNER });
  const { spans } = placeOpenings(f, walls, bucketWalls(walls).wallBucket, roofLimits());
  assert.equal([...spans.keys()].length, 1);
});

test("a window may reach over the joint from a full wall into the sloping wall in line with it (#184)", () => {
  const a = room("a", 0, 0, 4, 3);
  const b = { ...room("b", 4, 0, 8, 3), wall_heights: [2.6, null, null, null], wall_slopes: [1.4, null, null, null] };
  const o = { ...opening("window", "a", 0, 3.7, 1.2), sill: 0.9, height: 1.9 };
  const floor = floorOf([a, b], [o]);
  const walls = generateWalls(floor.rooms, { exterior: OUTER, interior: INNER }).walls;
  const { wallBucket } = bucketWalls(walls);
  const { openings, spans } = placeOpenings(floor, walls, wallBucket, roofLimits());
  assert.equal(openings.length, 1);
  assert.equal(openings[0].width, 1.2, "not shrunk or pushed back to fit its own wall");
  near(openings[0].start[0], 3.1);
  const onB = walls.find((w) => w.exterior && w.a[0] >= 3.99 && w.b[0] > 7.9 && Math.abs(w.a[1]) < 0.5)!;
  const onA = walls.find((w) => w.exterior && w.a[0] < 0.5 && w.b[0] <= 4.01 && w.b[0] > 3.9 && Math.abs(w.a[1]) < 0.5)!;
  assert.ok(onA && onB);
  const [partA] = spans.get(onA)!;
  const [partB] = spans.get(onB)!;
  near(partA.s1 - partA.s0, 0.9);
  near(partB.s1 - partB.s0, 0.3);
  // the top follows the lower sloping wall (2.6 - 1.2 * 0.3 / 4 = 2.51 at the end of the window) minus 2 cm
  near(partA.top, 2.49, 0.01);
  assert.equal(partA.top, partB.top);
});

test("an opening stops at the end of the walls in line with it: a corner is no joint to reach over (#184)", () => {
  const floor = floorOf([room("a", 0, 0, 4, 3)], [opening("window", "a", 0, 3.8, 1.2)]);
  const walls = generateWalls(floor.rooms, { exterior: OUTER, interior: INNER }).walls;
  const { openings } = placeOpenings(floor, walls, bucketWalls(walls).wallBucket, roofLimits());
  near(openings[0].start[0], 2.8);
});

test("a door stays on its own wall where a partition butts into it, an exterior window reaches over (#184)", () => {
  const floor = floorOf([room("a", 0, 0, 4, 3), room("b", 4, 0, 8, 3)], [opening("door", "a", 0, 3.7, 1)]);
  const walls = generateWalls(floor.rooms, { exterior: OUTER, interior: INNER }).walls;
  const { openings } = placeOpenings(floor, walls, bucketWalls(walls).wallBucket, roofLimits());
  near(openings[0].start[0], 3);
});

test("a glass pane over a split edge cuts both wall parts, and a 3 cm overhang cuts the next wall too (#184)", () => {
  const split = { ...room("a", 0, 0, 4, 3), wall_splits: [[2], null, null, null] };
  const pane = { ...opening("window", "a", 0, 2.1, 1.5), style: "glass_wall", front: "pane", sill: 0, height: 2.2 } as Opening;
  const f1 = floorOf([split], [pane]);
  const w1 = generateWalls(f1.rooms, { exterior: OUTER, interior: INNER }).walls;
  const r1 = placeOpenings(f1, w1, bucketWalls(w1).wallBucket, roofLimits());
  const lengths = [...r1.spans.values()].map((list) => list.reduce((sum, sp) => sum + sp.s1 - sp.s0, 0)).filter((x) => x > 0).sort();
  assert.equal(lengths.length, 2);
  near(lengths[0], 0.65, 1e-3);
  near(lengths[1], 0.85, 1e-3);
  const f2 = floorOf([room("a", 0, 0, 4, 3), room("b", 4, 0, 8, 3)], [opening("window", "a", 0, 3.53, 1)]);
  const w2 = generateWalls(f2.rooms, { exterior: OUTER, interior: INNER }).walls;
  const r2 = placeOpenings(f2, w2, bucketWalls(w2).wallBucket, roofLimits());
  const over = [...r2.spans.entries()].find(([w]) => w.exterior && w.a[0] >= 3.99 && w.b[0] > 7.9 && Math.abs(w.a[1]) < 0.5);
  assert.ok(over, "the wall in line has a hole");
  near(over![1][0].s1 - over![1][0].s0, 0.03, 1e-3);
});
