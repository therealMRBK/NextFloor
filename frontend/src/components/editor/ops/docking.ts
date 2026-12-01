// Where a piece of furniture dragged in the 2D editor lands. Every snap point counts the same and the one nearest the
// pointer wins, along x and z on their own: the wall behind the piece (which also turns its back to the wall), the faces of
// its room's walls (flush against them, or an edge in line with where a wall ends) and the edges and centres of the pieces
// standing up to 2 m away in the same room. With none in reach the piece puts its left and front edges on the grid.
// A piece at an angle, against a slanting wall or not standing on the floor (a ceiling lamp, a wall device) keeps the plain
// behaviour: its centre on the grid, then against the wall.

import { CEILING_TYPES, offsetAt, pointInPolygon, type Floor, type Furniture, type Room, type Vec2 } from "../../../model.ts";
import { mountBase } from "../../../packs.ts";
import { WALL_SNAP, wallSnap } from "../../../geometry/snap.ts";
import { dot, norm, sub } from "../../../geometry/vec2.ts";
import { floorWalls, type Wall, type WallSettings } from "../../../geometry/walls.ts";
import type { Guides } from "../canvas/draft.ts";

/** Pieces up to this far away (metres, between the two boxes) give lines to line up with. */
const NEIGHBOUR_RANGE = 2;
/** The ends of a wall face this close to the piece (metres) give lines to line up with. */
const WALL_RANGE = 0.3;
/** Half a degree: a piece or a wall turned less than this counts as square to the plan. */
const SKEW = Math.sin((0.5 * Math.PI) / 180);

const thousandths = (v: number) => Math.round(v * 1000) / 1000;

/** Half the extent along x and z of a piece standing square to the plan (its turn within half a degree of a quarter turn); null at an angle. */
export function squareHalves(f: Pick<Furniture, "w" | "d" | "rotation">): [number, number] | null {
  const quarters = Math.round(f.rotation / 90);
  if (Math.abs(f.rotation - quarters * 90) > 0.5) return null;
  return Math.abs(quarters) % 2 === 0 ? [f.w / 2, f.d / 2] : [f.d / 2, f.w / 2];
}

/** The axis a direction runs along (within half a degree), or null when it slants. */
function axisOf(v: Vec2): "x" | "z" | null {
  const length = norm(v);
  return Math.abs(v[1]) <= SKEW * length ? "x" : Math.abs(v[0]) <= SKEW * length ? "z" : null;
}

/** Whether a piece stands on the floor of its room: not hung from the ceiling or a wall, not put on a table. */
const standsOnFloor = (floor: Floor, f: Furniture): boolean => !CEILING_TYPES.has(f.type) && mountBase(floor, f) - offsetAt(floor, f.x, f.z) < 0.05;

/** A wall face of a room running along an axis: `at` across it, from `lo` to `hi` along it, looking (into the room) to +1 or −1 across. */
interface Face {
  across: "x" | "z";
  at: number;
  lo: number;
  hi: number;
  looks: 1 | -1;
}

/** The faces of the walls around a room and of the free walls standing in it, square to the plan and joined where they run on. */
function roomFaces(walls: readonly Wall[], room: Room): Face[] {
  const faces: Face[] = [];
  for (const w of walls) {
    if (w.bottom) continue;
    const length = norm(sub(w.b, w.a));
    if (length < 1e-6) continue;
    const left: Vec2 = [-(w.b[1] - w.a[1]) / length, (w.b[0] - w.a[0]) / length];
    for (const [side, offset, owner] of [[1, w.left, w.roomLeft], [-1, w.right, w.roomRight]] as const) {
      if (owner !== room.id) continue;
      const normal: Vec2 = [left[0] * side, left[1] * side];
      const across = axisOf(normal);
      if (!across) continue;
      const k = across === "x" ? 0 : 1;
      // the corners of the footprint on this face: the face runs between them, mitred into its neighbours
      const corners = w.footprint.filter((p) => Math.abs(dot(sub(p, w.a), normal) - offset) < 1e-4);
      if (corners.length < 2) continue;
      const along = corners.map((p) => p[1 - k]);
      const at = corners.reduce((sum, p) => sum + p[k], 0) / corners.length;
      faces.push({ across, at, lo: Math.min(...along), hi: Math.max(...along), looks: normal[k] > 0 ? 1 : -1 });
    }
  }
  // a face is cut into pieces where walls meet it from behind; seen from the room it runs on
  const key = (f: Face) => `${f.across}${f.looks}${Math.round(f.at * 1000)}`;
  faces.sort((a, b) => key(a).localeCompare(key(b)) || a.lo - b.lo);
  const joined: Face[] = [];
  for (const f of faces) {
    const last = joined.at(-1);
    if (last && key(last) === key(f) && f.lo <= last.hi + 0.01) last.hi = Math.max(last.hi, f.hi);
    else joined.push({ ...f });
  }
  return joined;
}

type Candidate = { at: number; guide?: number };

/**
 * Where a piece dragged to `raw` (where the pointer took its centre, not on any grid) lands, turned to the wall behind it
 * if any, with guides on the lines it found. `reach` (metres) is how far the edges and faces pull; the wall behind the piece
 * pulls from WALL_SNAP as before.
 */
export function snapDragged(
  floor: Floor,
  item: Furniture,
  raw: Vec2,
  grid: number,
  reach: number,
  settings: WallSettings,
): { x: number; z: number; rotation: number; guides: Guides } {
  const walls = floorWalls(floor, settings);
  const onGrid = (v: number, half: number) => thousandths(Math.round((v - half) / grid) * grid + half);
  const plain = () => {
    const centre = { ...item, x: onGrid(raw[0], 0), z: onGrid(raw[1], 0) };
    const flush = wallSnap(floor, centre, settings, WALL_SNAP, walls);
    return { x: flush?.x ?? centre.x, z: flush?.z ?? centre.z, rotation: flush?.rotation ?? item.rotation, guides: {} };
  };
  const room = floor.rooms.find((r) => r.points.length >= 3 && pointInPolygon(raw, r.points));
  const wall = wallSnap(floor, { ...item, x: raw[0], z: raw[1] }, settings, WALL_SNAP, walls);
  const rotation = wall?.rotation ?? item.rotation;
  const halves = squareHalves({ ...item, rotation });
  if (!room || !halves || !standsOnFloor(floor, item) || (wall && !axisOf(wall.normal))) return plain();

  const pieces = floor.furniture
    .filter((o) => o.id !== item.id && (!item.group || o.group !== item.group) && pointInPolygon([o.x, o.z], room.points) && standsOnFloor(floor, o))
    .flatMap((o) => {
      const h = squareHalves(o);
      return h ? [{ c: [o.x, o.z] as Vec2, h }] : [];
    })
    .filter((b) => Math.max(Math.abs(b.c[0] - raw[0]) - b.h[0] - halves[0], Math.abs(b.c[1] - raw[1]) - b.h[1] - halves[1]) <= NEIGHBOUR_RANGE);
  const faces = roomFaces(walls, room);
  const result = { x: 0, z: 0, rotation, guides: {} as Guides };
  for (const axis of ["x", "z"] as const) {
    const [k, o] = axis === "x" ? [0, 1] : [1, 0];
    const [c, h, other, otherHalf] = [raw[k], halves[k], raw[o], halves[o]];
    const found: Candidate[] = [];
    for (const b of pieces) {
      const [lo, hi] = [b.c[k] - b.h[k], b.c[k] + b.h[k]];
      // flush beside it where the two meet, in line with its edges or its centre anywhere
      if (Math.abs(other - b.c[o]) < otherHalf + b.h[o] + reach) found.push({ at: hi + h, guide: hi }, { at: lo - h, guide: lo });
      found.push({ at: lo + h, guide: lo }, { at: hi - h, guide: hi }, { at: b.c[k], guide: b.c[k] });
    }
    for (const f of faces) {
      if (f.across === axis) {
        // flush against the face, on the room side, where the piece is in front of it
        if ((c - f.at) * f.looks > 0 && other + otherHalf > f.lo - reach && other - otherHalf < f.hi + reach) found.push({ at: f.at + f.looks * h, guide: f.at });
      } else if (Math.abs(other - f.at) - otherHalf <= WALL_RANGE) {
        // an edge in line with where the face ends (an outer corner, the end of a wall)
        found.push({ at: f.lo + h, guide: f.lo }, { at: f.hi - h, guide: f.hi });
      }
    }
    const candidates = found.filter((p) => Math.abs(p.at - c) <= reach);
    if (wall && axisOf(wall.normal) === axis) candidates.push({ at: wall[axis] });
    const best = candidates.reduce<Candidate | null>((p, q) => (!p || Math.abs(q.at - c) < Math.abs(p.at - c) ? q : p), null);
    result[axis] = best ? thousandths(best.at) : onGrid(c, h);
    if (best?.guide !== undefined) result.guides[axis] = thousandths(best.guide);
  }
  return result;
}
