import assert from "node:assert/strict";
import { test } from "node:test";
import { glazingBars, leafMeet, leafSplit, newFloor, type Opening } from "../../model.ts";
import { buildFloorGeometry } from "../build.ts";
import { LOWER_OFFSET } from "../geo.ts";
import { buildOpeningParts, openingSlots, CLOSED, type OpeningState } from "../openings.ts";
import { slidingPanes } from "./windows.ts";
import { frontPieces } from "../../geometry/glass-front.ts";

const room = { id: "a", name: "a", area_id: null, points: [[0, 0], [6, 0], [6, 5], [0, 5]] as [number, number][], floor_material: "wood" as const };

function infosFor(opening: Partial<Opening>) {
  const full = { id: "o", room_id: "a", edge: 0, offset: 1.5, width: 1.2, type: "window", sill: 0.9, height: 1.3, hinge: "left", leaves: 1, swing: "in", cover: null, contact: null, contact2: null, tilt: null, ...opening } as Opening;
  return buildFloorGeometry({ ...newFloor("f", "F", 0), rooms: [room], openings: [full] }, 0.3, 0.1).openings;
}

const triangles = (g: { getAttribute(n: string): { count: number } | undefined }) => (g.getAttribute("position")?.count ?? 0) / 3;
const build = (opening: Partial<Opening>, state: Partial<OpeningState> = {}, cut = 1.2) => buildOpeningParts(infosFor(opening), new Map([["o", { ...CLOSED, ...state }]]), cut);
const positions = (g: { getAttribute(n: string): { array: ArrayLike<number> } | undefined }) => Array.from(g.getAttribute("position")?.array ?? []);

test("a window has frame parts and glass, and no blind without a cover", () => {
  const parts = build({});
  assert.ok(triangles(parts.frames) > 20);
  assert.ok(triangles(parts.glass) >= 2);
  assert.equal(triangles(parts.blinds), 0);
});

test("a blind adds a box above the window and slats down to the closed fraction", () => {
  const without = build({});
  const up = build({}, { cover: 0 });
  const half = build({}, { cover: 0.5 });
  assert.ok(triangles(up.frames) > triangles(without.frames), "the blind box");
  assert.equal(triangles(up.blinds), 0, "raised: no slats");
  assert.ok(triangles(half.blinds) > 0);
  const lowest = (parts: ReturnType<typeof build>) => Math.min(...positions(parts.blinds).filter((_, i) => i % 3 === 1));
  assert.ok(lowest(build({}, { cover: 1 })) < lowest(half), "further down when more closed");
});

test("an open window swings its sash into the room, and a tilted one leans", () => {
  const closed = positions(build({}).frames);
  const open = positions(build({}, { open: 1 }).frames);
  const tilted = positions(build({}, { tilt: 1 }).frames);
  assert.equal(closed.length, open.length);
  assert.notDeepEqual(closed, open);
  assert.notDeepEqual(closed, tilted);
  // the swung-open sash reaches into the room: further from the wall than any part of the closed window
  const depth = (p: number[]) => Math.max(...p.filter((_, i) => i % 3 === 2));
  assert.ok(depth(open) > depth(closed));
});

test("a double window has two sashes that move on their own", () => {
  const single = triangles(build({ leaves: 1 }).frames);
  const double = triangles(build({ leaves: 2 }).frames);
  assert.ok(double > single);
  assert.notDeepEqual(positions(build({ leaves: 2 }, { open: 1, open2: 0 }).frames), positions(build({ leaves: 2 }, { open: 0, open2: 1 }).frames));
});

test("glazing bars add to the sash, a glass wall has mullions instead of sashes", () => {
  assert.ok(triangles(build({ style: "bars" }).frames) > triangles(build({}).frames));
  const wall = build({ style: "glass_wall", width: 2.7, sill: 0, height: 2.4 });
  assert.ok(triangles(wall.glass) >= 3 * 2, "three panes");
});

test("a door has a frame, a leaf and handles; a passage only a gap", () => {
  const door = build({ type: "door", width: 0.9, sill: 0, height: 2.05 });
  assert.ok(triangles(door.frames) > 50);
  const passage = build({ type: "door", style: "passage", width: 0.9, sill: 0, height: 2.05 });
  assert.equal(triangles(passage.frames), 0);
  assert.equal(triangles(passage.glass), 0);
});

test("a door leaf swings around its hinge, a sliding one slides along the wall", () => {
  const door = (state: Partial<OpeningState>, extra: Partial<Opening> = {}) => positions(build({ type: "door", width: 0.9, sill: 0, height: 2.05, ...extra }, state).frames);
  assert.notDeepEqual(door({ open: 0 }), door({ open: 1 }));
  const closed = door({ open: 0 }, { style: "sliding" });
  const slid = door({ open: 1 }, { style: "sliding" });
  const depth = (p: number[]) => Math.max(...p.filter((_, i) => i % 3 === 2)) - Math.min(...p.filter((_, i) => i % 3 === 2));
  assert.ok(Math.abs(depth(closed) - depth(slid)) < 0.1, "a sliding leaf stays in the wall's depth");
});

test("front doors and glass doors have glass; room doors have none", () => {
  const glassOf = (style: string) => triangles(build({ type: "door", style: style as never, width: 0.9, sill: 0, height: 2.05 }).glass);
  assert.equal(glassOf("interior"), 0);
  assert.ok(glassOf("front") > 0);
  assert.ok(glassOf("front_glass") >= glassOf("front"));
  assert.ok(glassOf("glass") > 0);
  assert.ok(glassOf("sidelight") > 0, "a fixed pane beside the leaf");
});

test("a garage door shows panels while closed and lifts them under the ceiling when open", () => {
  const garage = (cover: number) => build({ type: "garage", width: 2.5, sill: 0, height: 2.1 }, { cover });
  assert.ok(triangles(garage(1).garage) > 0);
  assert.equal(triangles(garage(1).blinds), 0);
  const bucket = infosFor({ type: "garage", width: 2.5, sill: 0, height: 2.1 })[0].bucket;
  assert.deepEqual(new Set(garage(1).garage.getAttribute("fold").array), new Set([LOWER_OFFSET + bucket, bucket]));
  assert.equal(garage(1).garageTris[0].end, triangles(garage(1).garage));
  assert.equal(triangles(garage(0).garage), 0);
  assert.ok(triangles(garage(0.5).garage) > 0);
  assert.ok(triangles(garage(0.5).blinds) > 0);
  assert.ok(triangles(garage(0).blinds) > 0, "the lifted part lies flat under the ceiling");
  assert.ok(triangles(garage(1).frames) > 0);
});

test("the triangle ranges say which opening each part belongs to", () => {
  const infos = infosFor({});
  const parts = buildOpeningParts(infos, new Map(), 1.2);
  assert.deepEqual(parts.frameTris.map((r) => r.id), ["o"]);
  assert.equal(parts.frameTris[0].start, 0);
  assert.equal(parts.frameTris[0].end, triangles(parts.frames));
  assert.equal(parts.glassTris[0].end, triangles(parts.glass));
});

test("parts above the cut height carry the wall's fold bucket, the rest are always shown", () => {
  const folds = (cut: number) => Array.from(build({}, {}, cut).frames.getAttribute("fold")!.array);
  assert.ok(new Set(folds(10)).size === 1, "everything below the cut: always shown");
  assert.ok(new Set(folds(0.1)).size >= 1);
  assert.ok(folds(1.2).includes(-1));
  assert.ok(folds(1.2).some((f) => f !== -1), "the part above the cut folds with the wall");
});

test("an open window glows warm; with 'mark closed' the closed one does", () => {
  const colorSum = (parts: ReturnType<typeof build>) => Array.from(parts.frames.getAttribute("color")!.array).reduce((a, b) => a + b, 0);
  assert.ok(colorSum(build({}, { open: 1 })) > colorSum(build({})));
  const marked = (open: number) => colorSum(build({ mark: "closed" } as never, { open, sensed: true }));
  assert.ok(marked(0) > marked(1));
});

test("a sliding window: the pane at the hinge side slides in front of the fixed one; four panes with two leaves", () => {
  const one = slidingPanes(2.4, 0.06, true, 1, 1, 0);
  assert.equal(one.length, 2);
  assert.ok(one[0].slide! > 1, "the moving pane runs about half the width");
  assert.equal(one[1].slide, 0);
  assert.ok(one[0].x1 > one[1].x0, "the panes overlap in the middle");
  const four = slidingPanes(3.2, 0.06, true, 2, 1, 1);
  assert.deepEqual(four.map((p) => Math.sign(p.slide!)), [0, -1, 1, 0]);
  const mirrored = slidingPanes(2.4, 0.06, false, 1, 1, 0);
  assert.ok(mirrored[1].slide! < 0 && mirrored[0].slide === 0);
});

test("an open sliding door stays in the wall and moves along it; a top-hung window swings out at the bottom", () => {
  const door = { opens: "slide" as const, sill: 0, height: 2.15, width: 2.4 };
  const closed = positions(build(door).frames);
  const open = positions(build(door, { open: 1 }).frames);
  const depth = (p: number[]) => Math.max(...p.filter((_, i) => i % 3 === 2));
  assert.notDeepEqual(closed, open);
  assert.ok(depth(open) <= depth(closed) + 1e-6, "no part reaches into the room");
  const top = { opens: "top" as const };
  const out = (p: number[]) => Math.min(...p.filter((_, i) => i % 3 === 2));
  assert.ok(out(positions(build(top, { open: 1 }).frames)) < out(positions(build(top).frames)) - 0.1, "the bottom leaves the wall towards outside");
  // a tilt sensor opens a top-hung window as well
  assert.notDeepEqual(positions(build(top, { tilt: 1 }).frames), positions(build(top).frames));
});

test("a door in a lowered room stands on that room's floor, not on the floor level", () => {
  const lowered = { ...room, floor_offset: -0.39 };
  const opening = { id: "o", room_id: "a", edge: 0, offset: 1.5, width: 0.9, type: "door", sill: 0, height: 1.87, hinge: "left", leaves: 1, swing: "in", cover: null, contact: null, contact2: null, tilt: null } as Opening;
  const infos = buildFloorGeometry({ ...newFloor("f", "F", 0), rooms: [lowered], openings: [opening] }, 0.3, 0.1).openings;
  const parts = buildOpeningParts(infos, new Map([["o", CLOSED]]), 1.2);
  const ys = positions(parts.frames).filter((_, i) => i % 3 === 1);
  assert.ok(Math.abs(Math.min(...ys) - -0.39) < 0.02, `lowest part at ${Math.min(...ys)}`);
});

test("a door in a raised room stands on that room's floor, and a door sill lifts it further (#137)", () => {
  const door = (sill: number) => ({ id: "o", room_id: "a", edge: 0, offset: 1.5, width: 0.9, type: "door", sill, height: 1.87, hinge: "left", leaves: 1, swing: "in", cover: null, contact: null, contact2: null, tilt: null }) as Opening;
  const lowest = (offset: number, sill: number) => {
    const infos = buildFloorGeometry({ ...newFloor("f", "F", 0), rooms: [{ ...room, floor_offset: offset }], openings: [door(sill)] }, 0.3, 0.1).openings;
    const ys = positions(buildOpeningParts(infos, new Map([["o", CLOSED]]), 1.2).frames).filter((_, i) => i % 3 === 1);
    return Math.min(...ys);
  };
  assert.ok(Math.abs(lowest(0.3, 0) - 0.3) < 0.02, "raised room");
  assert.ok(Math.abs(lowest(0, 0.1) - 0.1) < 0.02, "door sill");
  assert.ok(Math.abs(lowest(0, 0)) < 0.02, "ordinary door unchanged");
});

test("a glass wall divides into about 0.9 m panes unless it is told how many", () => {
  const wall = (panes?: number | null) => build({ type: "window", sill: 0, height: 2.4, width: 3.6, style: "glass_wall", ...(panes === undefined ? {} : { panes }) });
  const auto = wall();
  const one = wall(0);
  const three = wall(3);
  // one pane: no mullion at all, so fewer frame boxes and a single sheet of glass
  assert.ok(triangles(one.frames) < triangles(auto.frames), "a single pane has no mullions");
  assert.equal(triangles(one.glass), 4, "one pane is one quad, glazed on both sides");
  // a number of its own wins over the automatic spacing
  assert.ok(triangles(three.frames) < triangles(auto.frames));
  assert.ok(triangles(three.frames) > triangles(one.frames), "three panes have two mullions");
  assert.equal(triangles(three.glass), 12, "three panes");
  // an unchanged plan keeps exactly what it drew before: the automatic spacing
  assert.equal(triangles(auto.glass), 16, "3.6 m gives four panes of about 0.88 m");
});

/** A curved wall: ten edges of 1 m, each turning 10 degrees the same way, closed by one back edge. */
function curvedRoom() {
  const points: [number, number][] = [[0, 0]];
  let [x, z, a] = [0, 0, 0];
  for (let i = 0; i < 10; i++) {
    a += (10 * Math.PI) / 180;
    x += Math.cos(a);
    z += Math.sin(a);
    points.push([x, z]);
  }
  return { ...room, points };
}

/** Six pieces of one pane on that wall, in the order the plan lists them. */
function pane(backwards = false) {
  const curved = curvedRoom();
  const pieces = frontPieces(curved, 0, 6)!;
  const list = pieces.map(
    (p, k) =>
      ({
        id: `g${k}`,
        room_id: "a",
        edge: p.edge,
        offset: p.offset,
        width: p.width,
        front: "f",
        type: "window",
        sill: 0,
        height: 2.4,
        style: "glass_wall",
        hinge: "left",
        leaves: 1,
        swing: "in",
        cover: null,
        contact: null,
        contact2: null,
        tilt: null,
      }) as Opening,
  );
  // the order the openings are listed in is the order the plan happens to hold them, which on a curved
  // wall is not necessarily the order along the outline
  return buildFloorGeometry({ ...newFloor("f", "F", 0), rooms: [curved], openings: backwards ? list.reverse() : list }, 0.3, 0.1).openings;
}

/** The plan points where two pieces of one pane meet, and the two outer ends of the pane. */
function paneEnds(infos: readonly { start: [number, number]; axis: [number, number]; width: number }[]) {
  const key = (p: [number, number]) => `${Math.round(p[0] * 50)},${Math.round(p[1] * 50)}`;
  const end = (i: number): [number, number] => [infos[i].start[0] + infos[i].axis[0] * infos[i].width, infos[i].start[1] + infos[i].axis[1] * infos[i].width];
  const count = new Map<string, number>();
  const at = new Map<string, [number, number]>();
  infos.forEach((_, i) => {
    for (const p of [infos[i].start as [number, number], end(i)]) {
      count.set(key(p), (count.get(key(p)) ?? 0) + 1);
      at.set(key(p), p);
    }
  });
  const joins = [...count].filter(([, n]) => n > 1).map(([k]) => at.get(k)!);
  const outer = [...count].filter(([, n]) => n === 1).map(([k]) => at.get(k)!);
  return { joins, outer };
}

/** One pane must be one sheet: no slot between its pieces and no frame standing in it. */
function assertOneSheet(infos: ReturnType<typeof pane>) {
  const joined = buildOpeningParts(infos, new Map([["f", CLOSED]]), 1.2);
  const gp = positions(joined.glass);
  const fp = positions(joined.frames);
  const { joins, outer } = paneEnds(infos);
  assert.equal(joins.length, infos.length - 1, "one join between each two pieces, and none at the outer ends");
  assert.equal(outer.length, 2, "a pane has two outer ends");
  for (const [jx, jz] of joins) {
    // the glass sits in the middle of the wall, so two walls at an angle have two different middles, and
    // ends that stop at their own middle stand 2.6 cm apart on a 10 degree bend — a slot through the pane
    const near: [number, number, number][] = [];
    // the glass stands in the middle of the wall, half a thickness off the axis the join sits on
    for (let i = 0; i + 2 < gp.length; i += 3) if (Math.hypot(gp[i] - jx, gp[i + 2] - jz) < 0.2) near.push([gp[i], gp[i + 1], gp[i + 2]]);
    let worst = 0;
    // in plan only: two vertices on one vertical line are the same point of the sheet, whatever their height
    for (const a of near) for (const b of near) worst = Math.max(worst, Math.hypot(a[0] - b[0], a[2] - b[2]));
    assert.ok(near.length > 0, "the pieces reach the join");
    assert.ok(worst < 0.002, `the two pieces meet at (${jx.toFixed(2)},${jz.toFixed(2)}), not ${worst.toFixed(3)} m apart`);
    // a jamb drawn at a join is a 4 cm post standing in the middle of the glass
    let post = 0;
    for (let i = 0; i + 2 < fp.length; i += 3) {
      if (fp[i + 1] < 0.1 || fp[i + 1] > 2.3) continue;
      if (Math.hypot(fp[i] - jx, fp[i + 2] - jz) < 0.2) post++;
    }
    assert.equal(post, 0, "no frame stands in the glass at a join");
  }
  for (const [ox, oz] of outer) {
    let jamb = 0;
    for (let i = 0; i + 2 < fp.length; i += 3) {
      if (fp[i + 1] < 0.1 || fp[i + 1] > 2.3) continue;
      if (Math.hypot(fp[i] - ox, fp[i + 2] - oz) < 0.2) jamb++;
    }
    assert.ok(jamb > 0, "the outer ends of a pane do carry a jamb");
  }
}

test("a pane over several edges is glazed as one, without jambs where its pieces meet", () => {
  const infos = pane();
  // every piece finds its own wall: none is dropped
  assert.equal(infos.length, 6);
  const joined = buildOpeningParts(infos, new Map([["f", CLOSED]]), 1.2);
  const apart = buildOpeningParts(
    infos.map((i) => ({ ...i, opening: { ...i.opening, front: null } })),
    new Map(),
    1.2,
  );
  assert.ok(triangles(joined.frames) < triangles(apart.frames), "no jamb where two pieces of one pane meet");
  // the glass itself stays the same, however the pieces are grouped
  assert.equal(triangles(joined.glass), triangles(apart.glass));
  assertOneSheet(infos);
});

test("the order the plan lists the pieces in does not decide where the jambs go", () => {
  // the openings of a curved wall are stored in the order the plan holds them, which is not always the
  // order along the outline. Taking the first and the last of that list as the pane's ends puts both
  // jambs of a two-piece pane right where the two pieces meet.
  const infos = pane(true);
  assert.equal(infos.length, 6);
  assertOneSheet(infos);
});

test("a garage door with a cover gets no roller blind in front of it (#85)", () => {
  const door = build({ type: "garage", width: 2.5, sill: 0, height: 2.1 }, { cover: 1 });
  const panelOnly = build({ type: "garage", width: 2.5, sill: 0, height: 2.1 }, { cover: 1, cover2: null });
  assert.equal(triangles(door.garage), triangles(panelOnly.garage));
  assert.equal(triangles(door.blinds), 0);
  // the outside blind box (cassette above the opening) is not drawn: no frame part reaches 0.2 m above the top
  const ys = positions(door.frames).filter((_, i) => i % 3 === 1);
  assert.ok(Math.max(...ys) < 2.1 + 0.15, "no blind cassette above a garage door");
});

test("a bay window over two edges gets its shutter box once its state is known under the front id (#115)", async () => {
  const { withFrontIds } = await import("../../entities/openings.ts");
  const base = { room_id: "a", type: "window", sill: 0.9, height: 1.3, hinge: "left", leaves: 1, swing: "in", cover: "cover.x", contact: null, contact2: null, tilt: null, front: "front-p1" } as const;
  const pieces = [
    { ...base, id: "p1", edge: 0, offset: 4.8, width: 1.2 },
    { ...base, id: "p2", edge: 1, offset: 0, width: 1.2 },
  ] as unknown as Opening[];
  const floor = { ...newFloor("f", "F", 0), rooms: [room], openings: pieces };
  const infos = buildFloorGeometry(floor, 0.3, 0.1).openings;
  const byPiece = new Map([["p1", { ...CLOSED, cover: 0.5 }], ["p2", { ...CLOSED, cover: 0.5 }]]);
  assert.equal(triangles(buildOpeningParts(infos, byPiece, 1.2).blinds), 0, "states only per piece: the pane finds none");
  assert.ok(triangles(buildOpeningParts(infos, withFrontIds(byPiece, [floor]), 1.2).blinds) > 0);
});

test("the 3D view keeps a slot for the front id of a bay window, so its shutter box is really drawn (#115)", async () => {
  const { withFrontIds } = await import("../../entities/openings.ts");
  const base = { room_id: "a", type: "window", sill: 0, height: 2.1, hinge: "left", leaves: 2, swing: "in", cover: "cover.x", contact: null, contact2: null, tilt: null, front: "front-p1" } as const;
  const pieces = [
    { ...base, id: "p1", edge: 0, offset: 4.8, width: 1.2 },
    { ...base, id: "p2", edge: 1, offset: 0, width: 1.2 },
  ] as unknown as Opening[];
  const plain = { ...base, id: "w", edge: 2, offset: 2, width: 1.2, front: null } as unknown as Opening;
  const floor = { ...newFloor("f", "F", 0), rooms: [room], openings: [...pieces, plain] };
  const infos = buildFloorGeometry(floor, 0.3, 0.1).openings;
  // what the 3D view is given: a state per piece, and for the pane one under its front id
  const up = { ...CLOSED, cover: 0 };
  const targets = withFrontIds(new Map([["p1", up], ["p2", up], ["w", up]]), [floor]);
  const slots = openingSlots(infos, undefined, targets);
  assert.deepEqual([...slots.keys()].sort(), ["front-p1", "p1", "p2", "w"]);
  // the shutter box is a frame part: with the blind up the pane must still have more frame than without any blind
  const framesOf = (states: ReadonlyMap<string, OpeningState>) => triangles(buildOpeningParts(infos.filter((i) => i.opening.front), states, 3).frames);
  assert.ok(framesOf(slots) > framesOf(new Map()), "the pane has its shutter box");
  // a slot that is moving keeps its state, and the blind comes down on the pane
  const moving = openingSlots(infos, new Map([["front-p1", { ...CLOSED, cover: 0.5 }]]), targets);
  assert.equal(moving.get("front-p1")?.cover, 0.5);
  assert.ok(triangles(buildOpeningParts(infos.filter((i) => i.opening.front), moving, 3).blinds) > 0);
});

test("a venetian blind can hang inside the room: its slats lie on the room side, the Raffstore's outside (#213)", () => {
  // the first wall runs along z = 0 and the room lies on the positive side
  const meanZ = (kind: Opening["blind"]) => {
    const p = positions(build({ blind: kind }, { cover: 0.7, slats: 0.5 }).blinds).filter((_, i) => i % 3 === 2);
    assert.ok(p.length > 0, `${kind} has slats`);
    return p.reduce((a, b) => a + b, 0) / p.length;
  };
  assert.ok(meanZ("venetian") < 0, "outside");
  assert.ok(meanZ("venetian_inside") > 0, "inside");
  assert.ok(meanZ("inside") > 0, "the roller blind inside stays where it was");
});

test("a Raffstore's slats turn with the tilt and hang close to the facade (#325)", () => {
  const zs = (slats: number) => positions(build({ blind: "venetian" }, { cover: 0.7, slats }).blinds).filter((_, i) => i % 3 === 2);
  const spread = (slats: number) => Math.max(...zs(slats)) - Math.min(...zs(slats));
  assert.ok(spread(1) > spread(0) + 0.05, "level slats are deeper than shut ones");
  // the room lies on the positive side of the wall along z = 0, so the outside is negative: level slats start within 2 cm of the face of the wall
  const wallOut = -infosFor({ blind: "venetian" })[0].faceOut;
  assert.ok(wallOut - Math.max(...zs(1)) < 0.02, "the slats do not float away from the facade");
});

test("a door colour paints the frame and leaf of a room door, not its handles, a window or a front door (#264)", () => {
  const rooms = [room, { ...room, id: "b", points: [[6, 0], [10, 0], [10, 5], [6, 5]] as [number, number][] }];
  const base = { room_id: "a", width: 0.9, type: "door", sill: 0, height: 2, hinge: "left", leaves: 1, swing: "in", cover: null, contact: null, contact2: null, tilt: null };
  const openings = [
    { ...base, id: "inner", edge: 1, offset: 2.5 },
    { ...base, id: "front", edge: 0, offset: 1.5 },
    { ...base, id: "win", edge: 2, offset: 3, type: "window", sill: 0.9, height: 1.2 },
    { ...base, id: "own", edge: 3, offset: 2.5, color: "#ff0000" },
  ] as Opening[];
  const infos = buildFloorGeometry({ ...newFloor("f", "F", 0), rooms, openings }, 0.3, 0.1).openings;
  assert.equal(infos.find((i) => i.opening.id === "inner")?.exterior, false);
  const paintsOf = (doorColor: string | null) => {
    const parts = buildOpeningParts(infos, new Map(), 1.2, -Infinity, doorColor);
    const tile = Array.from(parts.frames.getAttribute("tile")?.array ?? []);
    const per = new Map<string, Set<number>>();
    for (const r of parts.frameTris) per.set(r.id, new Set(Array.from({ length: (r.end - r.start) * 3 }, (_, k) => tile[(r.start * 3 + k) * 2 + 1])));
    return per;
  };
  const painted = (set: Set<number> | undefined) => [...(set ?? [])].some((v) => v < 0);
  const none = paintsOf(null);
  assert.ok(!["inner", "front", "win"].some((id) => painted(none.get(id))), "no colour: nothing painted");
  const white = paintsOf("#ffffff");
  const [WHITE, RED] = [-1 - 32767, -1 - 31 * 1024];
  assert.ok(white.get("inner")?.has(WHITE), "the room door in white");
  assert.ok([...(white.get("inner") ?? [])].some((v) => v >= 0), "its handles keep their colour");
  assert.ok(!painted(white.get("front")), "a door in an outer wall keeps its look");
  assert.ok(!painted(white.get("win")), "windows keep theirs");
  assert.ok(white.get("own")?.has(RED) && !white.get("own")?.has(WHITE), "a door's own colour wins");
});

test("the shutter box sits outside, inside above the opening, or built into the wall; the curtain moves in all three (#262)", () => {
  const z = (g: Parameters<typeof positions>[0]) => positions(g).filter((_, i) => i % 3 === 2);
  const bare = build({}, {}, 3);
  const at = (box: Opening["shutter_box"], house: Opening["shutter_box"] = null) =>
    buildOpeningParts(infosFor({ cover: "cover.k", shutter_box: box }), new Map([["o", { ...CLOSED, cover: 0.5 }]]), 3, -Infinity, null, house);
  const [outside, inside, builtIn, plain] = [at("outside"), at("inside"), at("built_in"), at(null)];
  assert.deepEqual(positions(plain.frames), positions(outside.frames), "no choice: the box outside as before");
  assert.ok(Math.min(...z(outside.frames)) < Math.min(...z(bare.frames)), "outside: the box stands out of the facade");
  assert.equal(Math.min(...z(inside.frames)), Math.min(...z(bare.frames)), "inside: nothing on the facade");
  assert.ok(Math.max(...z(inside.frames)) > Math.max(...z(bare.frames)), "inside: the box stands into the room");
  assert.deepEqual(positions(builtIn.frames), positions(bare.frames), "built in: no box at all");
  assert.ok(positions(plain.blinds).length > 0, "the curtain is there");
  for (const parts of [outside, inside, builtIn]) assert.deepEqual(positions(parts.blinds), positions(plain.blinds), "the curtain runs the same way");
  assert.deepEqual(positions(at(null, "built_in").frames), positions(bare.frames), "the house default applies");
  assert.deepEqual(positions(at("outside", "built_in").frames), positions(outside.frames), "the opening's own choice wins");
});

test("panes per leaf, a transom bar and unequal sashes (#271)", () => {
  assert.deepEqual(glazingBars({}), []);
  assert.deepEqual(glazingBars({ rows: 3 }).map((v) => +v.toFixed(3)), [0.333, 0.667]);
  assert.deepEqual(glazingBars({ rows: 3, transom: 0.7 }), [0.7], "a transom replaces the rows");
  assert.equal(leafSplit({}), 0.5);
  assert.equal(leafSplit({ split: 0.6 }), 0.6);
  assert.equal(leafSplit({ split: 0.05 }), 0.2);
  // where two leaves meet along the span, from its start: the main leaf hangs at the hinge side
  assert.equal(leafMeet(2, true, {}), 1);
  assert.equal(+leafMeet(1.5, true, { split: 0.6 }).toFixed(6), 0.9);
  assert.equal(+leafMeet(1.5, false, { split: 0.6 }).toFixed(6), 0.6);
  // windows: each bar adds a pane of glass per sash and frame pieces; the old look stays as it was
  const win = { leaves: 2 as const };
  assert.equal(triangles(build({ ...win, rows: 1, transom: null, split: null }).glass), triangles(build(win).glass));
  const glass = (o: Partial<Opening>) => triangles(build({ ...win, ...o }).glass);
  assert.equal(glass({ rows: 3 }) - glass({}), 2 * (glass({ rows: 2 }) - glass({})), "one more pane per sash and bar");
  assert.equal(glass({ transom: 0.7 }), glass({ rows: 2 }), "a transom makes two panes");
  assert.ok(triangles(build({ ...win, transom: 0.7 }).frames) > triangles(build(win).frames));
  assert.notDeepEqual(positions(build({ ...win, split: 0.6 }).frames), positions(build(win).frames));
  // the main leaf, on the hinge side, takes `split` of the width: the seam lies 0.7 W from the hinge side for either hinge
  for (const hinge of ["left", "right"] as const) {
    const atStart = infosFor({ ...win, hinge })[0].hingeAtStart;
    const xs = new Set(positions(build({ ...win, hinge, split: 0.7 }).frames).filter((_, i) => i % 3 === 0).map((v) => +v.toFixed(3)));
    const seam = atStart ? 0.9 + 1.2 * 0.7 : 0.9 + 1.2 * 0.3;
    assert.ok([...xs].some((v) => Math.abs(v - seam) < 0.06), `${hinge}: the main leaf is the wider one`);
    const wrong = atStart ? 0.9 + 1.2 * 0.3 : 0.9 + 1.2 * 0.7;
    assert.ok(![...xs].some((v) => Math.abs(v - wrong) < 0.02), `${hinge}: not the narrow one`);
  }
  // a French door: two glass leaves of three panes each
  const door = { type: "door" as const, sill: 0, height: 2.05, width: 1.6, leaves: 2 as const, style: "glass" as const };
  assert.ok(triangles(build({ ...door, rows: 3 }).glass) > triangles(build(door).glass));
  assert.notDeepEqual(positions(build({ ...door, split: 0.6 }).frames), positions(build(door).frames));
});

test("a triangular window: glass in a triangle, tip where asked (#219)", () => {
  const tri = { shape: "triangle" as const, width: 1.2, height: 1, sill: 1.5 };
  const rect = build({ width: 1.2, height: 1, sill: 1.5 });
  const plain = build({ ...tri, shape: null });
  assert.deepEqual(positions(plain.glass), positions(rect.glass), "no shape: the window as before");
  const glass = positions(build(tri).glass);
  assert.ok(glass.length > 0, "there is glass");
  // the glass narrows to a point under the lintel: at the top only the tip is left; at the sill it spans the width
  const ys = glass.filter((_, i) => i % 3 === 1);
  const xs = glass.filter((_, i) => i % 3 === 0);
  const span = (y: number) => {
    const at = xs.filter((_, i) => Math.abs(ys[i] - y) < 0.01);
    return at.length ? Math.max(...at) - Math.min(...at) : 0;
  };
  assert.ok(span(Math.min(...ys)) > 0.9, "wide at the bottom");
  assert.ok(span(Math.max(...ys)) < 0.05, "a point at the top");
  // the tip moves with `apex`: a right-angled gable window has it at one end
  const tipX = (o: Partial<Opening>) => {
    const g = positions(build({ ...tri, ...o }).glass);
    const gy = g.filter((_, i) => i % 3 === 1);
    const top = Math.max(...gy);
    return g.filter((_, i) => i % 3 === 0 && Math.abs(gy[i / 3] - top) < 0.01)[0];
  };
  // a triangle across the section cut (sill 0.9, height 1.3, cut 1.15) keeps its lower part, which always shows, and the upper one folds with the wall
  const fold = (g: { getAttribute(n: string): { array: ArrayLike<number> } | undefined }) => Array.from(g.getAttribute("fold")?.array ?? []);
  const cutGlass = build({ ...tri, height: 1.3, sill: 0.9 }, {}, 1.15).glass;
  const [always, folding] = [fold(cutGlass).filter((f) => f < 0).length, fold(cutGlass).filter((f) => f >= 0).length];
  assert.ok(always > 0 && folding > 0, "glass is split at the cut");
  const ph = positions(cutGlass);
  assert.ok(ph.filter((_, i) => i % 3 === 1 && fold(cutGlass)[(i - 1) / 3] < 0).every((y) => y <= 1.15 + 1e-6), "the always-shown part lies below the cut");
  assert.ok(Math.abs(tipX({ apex: 0.5 }) - tipX({ apex: null })) < 1e-6, "null = the middle");
  assert.ok(Math.abs(tipX({ apex: 0 }) - tipX({ apex: 1 })) > 0.5, "the tip moves along the width");
});

test("a glass wall under a roof slope follows it with its top edge instead of stopping at its height (#183)", () => {
  // the roof's underside rises along the wall: 1.9 m at the start of the glass wall, 2.5 m at its end
  const roofUnder = (x: number) => 1.6 + 0.2 * x;
  const glassTops = (extra: Partial<Opening>) => {
    const full = { id: "o", room_id: "a", edge: 0, offset: 3, width: 3, type: "window", sill: 0, height: 2.4, style: "glass_wall", panes: 0, hinge: "left", leaves: 1, swing: "in", cover: null, contact: null, contact2: null, tilt: null, ...extra } as Opening;
    const geo = buildFloorGeometry({ ...newFloor("f", "F", 0), height: 3, rooms: [room], openings: [full] }, 0.3, 0.1, [], [], roofUnder);
    const info = geo.openings[0];
    const parts = buildOpeningParts(geo.openings, new Map([["o", CLOSED]]), 5);
    const p = positions(parts.glass);
    // the highest glass vertex at the low end and at the high end of the wall (x runs along the wall)
    const topNear = (x: number) => Math.max(...p.filter((_, i) => i % 3 === 1 && Math.abs(p[i - 1] - x) < 0.3));
    return { info, low: topNear(1.5 + 0.1), high: topNear(4.5 - 0.1) };
  };
  const plain = glassTops({});
  assert.ok(Math.abs(plain.low - plain.high) < 1e-6, "without the option the glass is a rectangle");
  const follow = glassTops({ to_roof: true });
  assert.ok(follow.high - follow.low > 0.4, `the top rises with the roof: ${follow.low} to ${follow.high}`);
  assert.ok(follow.high > 2.2 && follow.info.top > 2.3, "it is not capped to the lowest point of the roof or to the height of 2.4 m");
  assert.ok(follow.info.topAt!(0) < follow.info.topAt!(3));
});

test("a glass wall that follows a roof dropping below its sill has no glass where the roof is below the sill, and none above the roof (#183)", () => {
  // the roof's underside runs from 0.8 m at the start of the wall to 1.4 m at its end; the sill is at 1.2 m
  const roofUnder = (x: number) => 0.5 + 0.2 * x;
  const full = { id: "o", room_id: "a", edge: 0, offset: 3, width: 3, type: "window", sill: 1.2, height: 1.2, style: "glass_wall", panes: 2, to_roof: true, hinge: "left", leaves: 1, swing: "in", cover: null, contact: null, contact2: null, tilt: null } as Opening;
  const geo = buildFloorGeometry({ ...newFloor("f", "F", 0), height: 3, rooms: [room], openings: [full] }, 0.3, 0.1, [], [], roofUnder);
  const parts = buildOpeningParts(geo.openings, new Map([["o", CLOSED]]), 5);
  for (const g of [parts.glass, parts.frames]) {
    const p = positions(g);
    assert.ok(p.length > 0);
    for (let i = 0; i < p.length; i += 3) if (g === parts.glass || roofUnder(p[i]) > 1.2) assert.ok(p[i + 1] <= roofUnder(p[i]) + 0.05, `a part pokes through the roof: y ${p[i + 1]} at x ${p[i]}`);
  }
  // the sill rail (y 1.2 to 1.23) ends where the roof meets the sill (x = 3.5), it does not stick out past the slope
  const fp = positions(parts.frames);
  for (let i = 0; i < fp.length; i += 3) if (fp[i + 1] >= 1.2 - 1e-6 && fp[i + 1] <= 1.23 + 1e-6) assert.ok(fp[i] >= 3.5 - 0.02, `sill rail reaches past the slope: x ${fp[i]}`);
  const ys = positions(parts.glass).filter((_, i) => i % 3 === 1);
  assert.ok(Math.min(...ys) >= geo.openings[0].sill - 1e-6, `glass reaches below the sill: ${Math.min(...ys)}`);
});

test("a glass wall that follows the roof reaches the roof, not 2 cm short of it, and has no blind through the roof (#183)", () => {
  const roofUnder = (x: number) => 1.6 + 0.4 * x;
  const full = { id: "o", room_id: "a", edge: 0, offset: 3, width: 3, type: "window", sill: 0, height: 2.4, style: "glass_wall", panes: 0, to_roof: true, blind: "roller", hinge: "left", leaves: 1, swing: "in", cover: null, contact: null, contact2: null, tilt: null } as Opening;
  const geo = buildFloorGeometry({ ...newFloor("f", "F", 0), height: 3, rooms: [room], openings: [full] }, 0.3, 0.1, [], [], roofUnder);
  const info = geo.openings[0];
  assert.ok(roofUnder(1.5 + 1.5) - info.topAt!(1.5) < 0.003, "the glass line meets the roof");
  assert.equal(triangles(buildOpeningParts(geo.openings, new Map([["o", { ...CLOSED, cover: 0.5 }]]), 5).blinds), 0);
  // the roof crosses the wall height (3 m) at x = 3.5: the wall's top line must still run over the glass
  const p = Array.from(geo.lines.getAttribute("position").array);
  let over = 0;
  for (let i = 0; i + 5 < p.length; i += 6) if (Math.abs(p[i + 2]) < 0.5 && p[i] > 1.6 && p[i + 3] < 4.4 && p[i + 1] > 2.2 && p[i + 4] > 2.2 && p[i] !== p[i + 3]) over++;
  assert.ok(over > 0, "the glass has a top line");
});
