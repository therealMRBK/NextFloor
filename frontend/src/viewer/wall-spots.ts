// Free places on a room's walls for a small card: beside doors and windows, above low furniture, never behind a cabinet. And which of
// them shows best from where the camera is. Pure geometry; the cards themselves are drawn in live-climate.ts.

import type { Wall } from "../geometry/walls.ts";
import { roomOffset, type Floor, type Furniture, type Vec2 } from "../model.ts";
import { mountBase } from "../packs.ts";
import type { OpeningInfo } from "./build.ts";
import { roofLimits, wallTops } from "./build/placement.ts";
import { openingSpans } from "./lighting/surface.ts";

export interface WallSpot {
  /** The middle of the card (above the floor's level) and the way the wall looks into the room. */
  x: number;
  y: number;
  z: number;
  normal: Vec2;
  /** The fold bucket of its wall: tells whether the wall is cut down or glass now. */
  bucket: number;
  /** How much room the free piece leaves; the wider one wins between equal walls. */
  width: number;
  /** The card's size here: 1 = full, less where the free piece is smaller. */
  scale: number;
}

/** The underside of the roof above a point of the floor (null: none there), as the walls are cut by it. */
type RoofUnder = (x: number, z: number) => number | null;

/** What can stand between the camera and a card: wall lines with their height and bucket, and furniture as turned boxes. */
export interface Obstacles {
  /** `top`: its highest point; `topAt`: where it is lower, along a slope or under the roof. `gaps`: open passages in it, as parts of its length (0 to 1) with their lower and upper edge. */
  walls: { a: Vec2; b: Vec2; top: number; topAt?: (x: number, z: number) => number; bucket: number; gaps?: [number, number, number, number][] }[];
  boxes: Box[];
  /** The sloped view: how high walls are drawn above a point. */
  cap?: ((x: number, z: number) => number) | null;
}

interface Box {
  x: number;
  z: number;
  cos: number;
  sin: number;
  w: number;
  d: number;
  y0: number;
  y1: number;
}

/** The middle of a card above the room's floor, and how far it hovers before the wall. */
const HIGH = 1.7;
/** Where the middle does not fit, a card goes up instead of getting smaller; then it shrinks. */
const HIGHER = [0, 0.2, 0.4];
/** Under a slope there may be room only further down. */
const LOWER = [-0.2, -0.4, -0.6];
/** How much wall stays free above a card, and how closely a sloping top is looked at. */
const ABOVE = 0.1;
const STEP = 0.1;
const SCALES = [1, 0.85, 0.7, 0.55];
const HOVER = 0.08;
/** Furniture closer to the wall than this covers it. */
const NEAR = 0.45;
const MARGIN = 0.06;
const ROOM_SIZED = 2.6;
/** A sheet wider and higher than this is a wall's lining (paint, wallpaper), not a picture. */
const LINING = 1.2;

function furnitureBoxes(floor: Floor): Box[] {
  const sizes = floor.rooms.map((r) => [0, 1].map((i) => [Math.min(...r.points.map((p) => p[i])), Math.max(...r.points.map((p) => p[i]))]));
  // a rug hides nothing; a piece as large as its room is a frame around it (panelling, a railing), and a thin one as large as a wall is its lining
  const solid = (f: Furniture) => {
    if (f.h <= 0.05 || (f.w > ROOM_SIZED && f.d > ROOM_SIZED)) return false;
    if (Math.max(f.w, f.d) > LINING && f.h > LINING && Math.min(f.w, f.d) <= 0.03) return false;
    const [w, d] = Math.round(f.rotation / 90) % 2 ? [f.d, f.w] : [f.w, f.d];
    return !sizes.some(([x, z]) => f.x > x[0] && f.x < x[1] && f.z > z[0] && f.z < z[1] && w > 0.85 * (x[1] - x[0]) && d > 0.85 * (z[1] - z[0]));
  };
  return floor.furniture.filter(solid).map((f) => {
    const a = (f.rotation * Math.PI) / 180;
    const y0 = mountBase(floor, f);
    return { x: f.x, z: f.z, cos: Math.cos(a), sin: Math.sin(a), w: f.w / 2, d: f.d / 2, y0, y1: y0 + f.h };
  });
}

/** Whether a box is the frame around one of these passages (a door molding as a model of its own): one looks through it. */
function frames(b: Box, walls: Obstacles["walls"]): boolean {
  const [along, deep] = b.w > b.d ? [b.w, b.d] : [b.d, b.w];
  const [ux, uz] = b.w > b.d ? [b.cos, b.sin] : [-b.sin, b.cos];
  if (deep > 0.2) return false;
  return walls.some(({ a, b: e, gaps }) => {
    const [dx, dz] = [e[0] - a[0], e[1] - a[1]];
    const length = Math.hypot(dx, dz) || 1;
    const s = ((b.x - a[0]) * dx + (b.z - a[1]) * dz) / length;
    const off = ((b.x - a[0]) * dz - (b.z - a[1]) * dx) / length;
    if (Math.abs(off) > 0.15 || Math.abs(ux * dx + uz * dz) < 0.98 * length) return false;
    return !!gaps?.some((g) => s - along <= g[0] * length && s + along >= g[1] * length && b.y0 <= g[2] + 0.05 && b.y1 >= g[3]);
  });
}

/** `openDoors`: doors one looks through like a passage (on foot). */
export function obstaclesOf(floor: Floor, walls: readonly Wall[], buckets: readonly number[], openings: readonly OpeningInfo[] = [], roofUnder?: RoofUnder, openDoors?: ReadonlySet<string>): Obstacles {
  const limits = roofLimits(roofUnder);
  const passages = openings.filter((o) => o.opening.style === "passage" || openDoors?.has(o.opening.id));
  const lines = walls.map((w, i) => {
    const [dx, dz] = [w.b[0] - w.a[0], w.b[1] - w.a[1]];
    const length = Math.hypot(dx, dz) || 1;
    const gaps = openingSpans(w, [dx / length, dz / length], length, passages).map((s): [number, number, number, number] => [s.s0 / length, s.s1 / length, s.y0, s.y1]);
    const tops = wallTops(w, floor.height, limits);
    return { a: w.a, b: w.b, top: tops.H, ...(tops.varies || roofUnder ? { topAt: tops.topAt } : {}), bucket: buckets[i], gaps };
  });
  return { walls: lines, boxes: furnitureBoxes(floor).filter((b) => !frames(b, lines)) };
}

/** The widest free piece between 0 and `length` after the taken pieces are cut out. */
export function widestGap(length: number, taken: readonly (readonly [number, number])[]): [number, number] | null {
  let best: [number, number] | null = null;
  let at = 0;
  for (const [from, to] of [...taken, [length, length] as const].sort((p, q) => p[0] - q[0])) {
    const end = Math.min(from, length); // a piece beyond the wall's end leaves no room there
    if (end - at > (best ? best[1] - best[0] : 0)) best = [at, end];
    at = Math.max(at, to);
  }
  return best;
}

/** Rooms without a card of their own that are open ("no wall") to a room that has one: its card may hang on their walls too. */
export function lentWalls(open: readonly (readonly [string, string])[], cards: { has(id: string): boolean }): Map<string, string> {
  const lent = new Map<string, string>();
  for (const pair of open) for (const [a, b] of [pair, [pair[1], pair[0]]]) if (!cards.has(a) && cards.has(b) && !lent.has(a)) lent.set(a, b);
  return lent;
}

/**
 * For every room one place per wall that has a free piece for a card of `width` × `height` or a smaller copy of it, the largest first.
 * `lent`: rooms whose walls count for another room (see `lentWalls`). `roofUnder`: the roof that cuts the walls.
 */
export function wallSpots(floor: Floor, walls: readonly Wall[], buckets: readonly number[], openings: OpeningInfo[], width: number, height: number, lent?: ReadonlyMap<string, string>, roofUnder?: RoofUnder): Map<string, WallSpot[]> {
  const limits = roofLimits(roofUnder);
  const spots = new Map<string, WallSpot[]>();
  const boxes = furnitureBoxes(floor);
  walls.forEach((wall, i) => {
    const [dx, dz] = [wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]];
    const length = Math.hypot(dx, dz);
    if (length < width * SCALES[SCALES.length - 1] || wall.bottom) return;
    const along: Vec2 = [dx / length, dz / length];
    const tops = wallTops(wall, floor.height, limits);
    const sloped = tops.varies || !!roofUnder;
    for (const side of [1, -1] as const) {
      const own = side > 0 ? wall.roomLeft : wall.roomRight;
      const room = floor.rooms.find((r) => r.id === ((own && lent?.get(own)) ?? own));
      if (!room) continue;
      const ground = roomOffset(room);
      const normal: Vec2 = [-along[1] * side, along[0] * side];
      const face = side > 0 ? wall.left : wall.right;
      const covers: { y0: number; y1: number; span: [number, number] }[] = openingSpans(wall, along, length, openings).map((s) => ({ y0: s.y0, y1: s.y1, span: [s.s0 - MARGIN, s.s1 + MARGIN] }));
      for (const f of boxes) {
        const corners = [-1, 1].flatMap((u) => [-1, 1].map((v) => [f.x + u * f.w * f.cos - v * f.d * f.sin - wall.a[0], f.z + u * f.w * f.sin + v * f.d * f.cos - wall.a[1]]));
        const off = corners.map(([x, z]) => x * normal[0] + z * normal[1] - face);
        if (Math.min(...off) > NEAR || Math.max(...off) < 0) continue;
        const s = corners.map(([x, z]) => x * along[0] + z * along[1]);
        covers.push({ y0: f.y0, y1: f.y1, span: [Math.min(...s) - MARGIN, Math.max(...s) + MARGIN] });
      }
      // the wall as it is drawn: under a slope every stretch has a top of its own, on its line and at the face the card hangs before
      const cells = sloped ? Math.ceil(length / STEP) : 0;
      const topOf = (s: number) => Math.min(...[0, face].map((d) => tops.topAt(wall.a[0] + along[0] * s + normal[0] * d, wall.a[1] + along[1] * s + normal[1] * d)));
      const edge = Array.from({ length: cells + 1 }, (_, n) => (sloped ? topOf((n * length) / cells) : tops.H));
      const highest = Math.max(...edge);
      const tooLow = (y: number): [number, number][] => edge.slice(1).flatMap((e, n): [number, number][] => (Math.min(e, edge[n]) < y ? [[(n * length) / cells, ((n + 1) * length) / cells]] : []));
      const place = SCALES.flatMap((scale) => [...HIGHER, ...(sloped ? LOWER : [])].map((up) => ({ scale, y: Math.min(ground + HIGH + up, highest - (height * scale) / 2 - ABOVE) })))
        .map(({ scale, y }) => {
          const [low, high] = [y - (height * scale) / 2, y + (height * scale) / 2];
          const gap = low < ground + 0.6 ? null : widestGap(length, [...covers.filter((c) => c.y0 < high && c.y1 > low).map((c) => c.span), ...tooLow(high + ABOVE - 1e-6)]);
          return { scale, y, gap };
        })
        .find((p) => p.gap && p.gap[1] - p.gap[0] >= width * p.scale);
      if (!place?.gap) continue;
      const { scale, y, gap } = place;
      const s = (gap[0] + gap[1]) / 2;
      const list = spots.get(room.id) ?? [];
      list.push({ x: wall.a[0] + along[0] * s + normal[0] * (face + HOVER), y, z: wall.a[1] + along[1] * s + normal[1] * (face + HOVER), normal, bucket: buckets[i], width: gap[1] - gap[0], scale });
      spots.set(room.id, list);
    }
  });
  for (const list of spots.values()) list.sort((p, q) => q.scale - p.scale || q.width - p.width);
  return spots;
}

type Point = readonly [number, number, number];

/** Whether something stands between the camera and a point. Walls whose bucket is in `open` are glass or cut down. */
export function covered(eye: Point, p: Point, things: Obstacles, open: number): boolean {
  const [dx, dy, dz] = [p[0] - eye[0], p[1] - eye[1], p[2] - eye[2]];
  for (const w of things.walls) {
    if (open & (1 << w.bucket)) continue;
    const [ex, ez] = [w.b[0] - w.a[0], w.b[1] - w.a[1]];
    const det = dx * ez - dz * ex;
    if (Math.abs(det) < 1e-9) continue;
    const [ox, oz] = [w.a[0] - eye[0], w.a[1] - eye[2]];
    const t = (ox * ez - oz * ex) / det;
    const u = (ox * dz - oz * dx) / det;
    const y = eye[1] + dy * t;
    if (w.gaps?.some((g) => u > g[0] && u < g[1] && y > g[2] && y < g[3])) continue;
    if (t > 0 && t < 0.99 && u >= 0 && u <= 1 && y < w.top && !(w.topAt && y >= w.topAt(eye[0] + dx * t, eye[2] + dz * t)) && !(things.cap && y >= things.cap(eye[0] + dx * t, eye[2] + dz * t))) return true;
  }
  return things.boxes.some((b) => {
    const turn = (x: number, z: number) => [(x - b.x) * b.cos + (z - b.z) * b.sin, (z - b.z) * b.cos - (x - b.x) * b.sin];
    const [from, to] = [turn(eye[0], eye[2]), turn(p[0], p[2])];
    let [t0, t1] = [0, 1];
    for (const [s, e, lo, hi] of [[from[0], to[0], -b.w, b.w], [from[1], to[1], -b.d, b.d], [eye[1], p[1], b.y0, b.y1]]) {
      const v = e - s;
      if (Math.abs(v) < 1e-9) {
        if (s < lo || s > hi) return false;
        continue;
      }
      t0 = Math.max(t0, Math.min((lo - s) / v, (hi - s) / v));
      t1 = Math.min(t1, Math.max((lo - s) / v, (hi - s) / v));
    }
    return t0 < t1;
  });
}

/** How well a card at this place can be read from the camera: 0 (from behind, covered, its wall cut down) to 1. */
export function spotScore(spot: WallSpot, eye: Point, things: Obstacles, standing: number, glass: number, width: number, height: number): number {
  if (!(standing & (1 << spot.bucket))) return 0;
  const [dx, dy, dz] = [eye[0] - spot.x, eye[1] - spot.y, eye[2] - spot.z];
  const facing = (dx * spot.normal[0] + dz * spot.normal[1]) / (Math.hypot(dx, dy, dz) || 1);
  if (facing < 0.08) return 0;
  const open = glass | (0xffff & ~standing);
  let seen = 0;
  for (const u of [-0.45, 0, 0.45])
    for (const v of [-0.45, 0, 0.45]) if (!covered(eye, [spot.x + u * width * spot.scale * spot.normal[1], spot.y + v * height * spot.scale, spot.z - u * width * spot.scale * spot.normal[0]], things, open)) seen++;
  return (seen / 9) * Math.min(1, facing / 0.7) * spot.scale;
}

/** The place to show the card: it stays where it can be read, and moves only for a clearly better wall. -1: nowhere. */
export function pickSpot(scores: readonly number[], now: number): number {
  let best = -1;
  scores.forEach((s, i) => {
    if (s > 0 && (best < 0 || s > scores[best] + 0.05)) best = i;
  });
  if (best < 0 || !(scores[now] > 0)) return best;
  return scores[now] < 0.75 && scores[best] > scores[now] * 1.35 ? best : now;
}
