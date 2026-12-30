// Free places on a room's walls for a small card: beside doors and windows, above low furniture, never behind a cabinet. And which of
// them shows best from where the camera is. Pure geometry; the cards themselves are drawn in live-climate.ts.

import type { Wall } from "../geometry/walls.ts";
import { roomOffset, type Floor, type Vec2 } from "../model.ts";
import { mountBase } from "../packs.ts";
import type { OpeningInfo } from "./build.ts";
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
}

/** What can stand between the camera and a card: wall lines with their height and bucket, and furniture as turned boxes. */
export interface Obstacles {
  walls: { a: Vec2; b: Vec2; top: number; bucket: number }[];
  boxes: Box[];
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
const HOVER = 0.04;
/** Furniture closer to the wall than this covers it. */
const NEAR = 0.45;
const MARGIN = 0.06;
const ROOM_SIZED = 2.6;

function furnitureBoxes(floor: Floor): Box[] {
  // a rug hides nothing, and a piece as large as a room is a frame around it (panelling, a railing), not something solid
  return floor.furniture.filter((f) => f.h > 0.05 && !(f.w > ROOM_SIZED && f.d > ROOM_SIZED)).map((f) => {
    const a = (f.rotation * Math.PI) / 180;
    const y0 = mountBase(floor, f);
    return { x: f.x, z: f.z, cos: Math.cos(a), sin: Math.sin(a), w: f.w / 2, d: f.d / 2, y0, y1: y0 + f.h };
  });
}

export function obstaclesOf(floor: Floor, walls: readonly Wall[], buckets: readonly number[]): Obstacles {
  return {
    walls: walls.map((w, i) => ({ a: w.a, b: w.b, top: Math.min(w.height ?? floor.height, w.heightEnd ?? Infinity), bucket: buckets[i] })),
    boxes: furnitureBoxes(floor),
  };
}

/** The widest free piece between 0 and `length` after the taken pieces are cut out. */
export function widestGap(length: number, taken: readonly (readonly [number, number])[]): [number, number] | null {
  let best: [number, number] | null = null;
  let at = 0;
  for (const [from, to] of [...taken, [length, length] as const].sort((p, q) => p[0] - q[0])) {
    if (from - at > (best ? best[1] - best[0] : 0)) best = [at, Math.min(from, length)];
    at = Math.max(at, to);
  }
  return best;
}

/** For every room one place per wall that has a free piece of `width` × `height`, the widest first. */
export function wallSpots(floor: Floor, walls: readonly Wall[], buckets: readonly number[], openings: OpeningInfo[], width: number, height: number): Map<string, WallSpot[]> {
  const spots = new Map<string, WallSpot[]>();
  const boxes = furnitureBoxes(floor);
  walls.forEach((wall, i) => {
    const [dx, dz] = [wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]];
    const length = Math.hypot(dx, dz);
    if (length < width || wall.bottom) return;
    const along: Vec2 = [dx / length, dz / length];
    const top = Math.min(wall.height ?? floor.height, wall.heightEnd ?? Infinity);
    for (const side of [1, -1] as const) {
      const room = floor.rooms.find((r) => r.id === (side > 0 ? wall.roomLeft : wall.roomRight));
      if (!room) continue;
      const ground = roomOffset(room);
      const y = Math.min(ground + HIGH, top - height / 2 - 0.1);
      const [low, high] = [y - height / 2, y + height / 2];
      if (low < ground + 0.6) continue;
      const normal: Vec2 = [-along[1] * side, along[0] * side];
      const face = side > 0 ? wall.left : wall.right;
      const taken: [number, number][] = openingSpans(wall, along, length, openings).filter((s) => s.y0 < high && s.y1 > low).map((s) => [s.s0 - MARGIN, s.s1 + MARGIN]);
      for (const f of boxes) {
        if (f.y0 > high || f.y1 < low) continue;
        const corners = [-1, 1].flatMap((u) => [-1, 1].map((v) => [f.x + u * f.w * f.cos - v * f.d * f.sin - wall.a[0], f.z + u * f.w * f.sin + v * f.d * f.cos - wall.a[1]]));
        const off = corners.map(([x, z]) => x * normal[0] + z * normal[1] - face);
        if (Math.min(...off) > NEAR || Math.max(...off) < 0) continue;
        const s = corners.map(([x, z]) => x * along[0] + z * along[1]);
        taken.push([Math.min(...s) - MARGIN, Math.max(...s) + MARGIN]);
      }
      const gap = widestGap(length, taken);
      if (!gap || gap[1] - gap[0] < width) continue;
      const s = (gap[0] + gap[1]) / 2;
      const list = spots.get(room.id) ?? [];
      list.push({ x: wall.a[0] + along[0] * s + normal[0] * (face + HOVER), y, z: wall.a[1] + along[1] * s + normal[1] * (face + HOVER), normal, bucket: buckets[i], width: gap[1] - gap[0] });
      spots.set(room.id, list);
    }
  });
  for (const list of spots.values()) list.sort((p, q) => q.width - p.width);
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
    if (t > 0 && t < 0.99 && u >= 0 && u <= 1 && eye[1] + dy * t < w.top) return true;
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
    for (const v of [-0.45, 0, 0.45]) if (!covered(eye, [spot.x + u * width * spot.normal[1], spot.y + v * height, spot.z - u * width * spot.normal[0]], things, open)) seen++;
  return (seen / 9) * Math.min(1, facing / 0.45);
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
