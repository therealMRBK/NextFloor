// Markers of people and cameras as things of their room: they shrink with it when the view moves away, and a person stands where the
// marker is free, beside or above the furniture and seen against no other room. Pure geometry; viewer3d.ts places the pins.

import type { Vec2 } from "../../model.ts";
import { pointInPolygon } from "../../model.ts";
import { covered, type Obstacles } from "../wall-spots.ts";

type Point = [number, number, number];

/** How wide a marker is at most in the room (m), and the smallest place to tap (CSS px). */
export const CAMERA_SIZE = 0.35;
export const NAME_SIZE = 0.4;
export const FINGER = 26;

/** How wide a person's marker is in the room (m): from afar as large on the screen as a face needs, close by as large as a face in the room. */
const [FACE_PX, FACE_MIN, FACE_MAX] = [34, 0.32, 0.7];
export function personSize(distance: number, focal: number, viewHeight: number): number {
  return Math.max(FACE_MIN, Math.min(FACE_MAX, (FACE_PX * 2 * distance) / focal / viewHeight));
}

/** The scale that keeps a marker of `native` px no wider than `metres` at this distance; never above `largest`. */
export function markerScale(metres: number, distance: number, focal: number, viewHeight: number, native: number, largest = 1): number {
  return Math.min(largest, (metres * viewHeight * focal) / 2 / Math.max(distance, 0.01) / native);
}

/** A marker that is no thing of its room (any more) gets its own size and place to tap back; nothing to add to its transform. */
export function fullSize(pin: Pick<HTMLElement, "classList" | "style">): "" {
  if (pin.classList.contains("nf-in-room")) {
    pin.classList.remove("nf-in-room");
    pin.style.removeProperty("--nf-tap");
  }
  return "";
}

/** Whether what lies behind p, seen from the camera, is another room: the line of sight leaves the room over its walls. */
export function overOtherRoom(eye: Point, p: Point, room: readonly Vec2[], top: number): boolean {
  const [dx, dy, dz] = [p[0] - eye[0], p[1] - eye[1], p[2] - eye[2]];
  let exit = Infinity;
  room.forEach((a, i) => {
    const b = room[(i + 1) % room.length];
    const [ex, ez] = [b[0] - a[0], b[1] - a[1]];
    const det = dx * ez - dz * ex;
    if (Math.abs(det) < 1e-9) return;
    const t = ((a[0] - eye[0]) * ez - (a[1] - eye[2]) * ex) / det;
    const u = ((a[0] - eye[0]) * dz - (a[1] - eye[2]) * dx) / det;
    if (t > 1 && u >= 0 && u <= 1) exit = Math.min(exit, t);
  });
  return eye[1] + dy * exit > top;
}

/** How far a point is from the nearest edge of a room, and the point of that edge. */
function edgeOf(points: readonly Vec2[], x: number, z: number): { far: number; at: Vec2 } {
  let best = { far: Infinity, at: [x, z] as Vec2 };
  points.forEach((a, i) => {
    const b = points[(i + 1) % points.length];
    const [ex, ez] = [b[0] - a[0], b[1] - a[1]];
    const k = Math.max(0, Math.min(1, ((x - a[0]) * ex + (z - a[1]) * ez) / (ex * ex + ez * ez || 1)));
    const at: Vec2 = [a[0] + k * ex, a[1] + k * ez];
    const far = Math.hypot(x - at[0], z - at[1]);
    if (far < best.far) best = { far, at };
  });
  return best;
}

/** The point of a room that is furthest from its edges, and how far that is: where there is most room in an angled one. */
export function roomiest(points: readonly Vec2[]): { at: Vec2; far: number } {
  const [xs, zs] = [0, 1].map((i) => points.map((p) => p[i]));
  let [x0, x1, z0, z1] = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
  let best = { at: [(x0 + x1) / 2, (z0 + z1) / 2] as Vec2, far: -1 };
  // a grid over the room, then a finer one around the best point, and again
  for (let round = 0; round < 4; round++) {
    const [sx, sz] = [(x1 - x0) / 12, (z1 - z0) / 12];
    for (let i = 0; i <= 12; i++)
      for (let j = 0; j <= 12; j++) {
        const at: Vec2 = [x0 + i * sx, z0 + j * sz];
        const far = pointInPolygon(at, points as Vec2[]) ? edgeOf(points, ...at).far : -1;
        if (far > best.far + 1e-6) best = { at, far };
      }
    [x0, x1, z0, z1] = [best.at[0] - sx, best.at[0] + sx, best.at[1] - sz, best.at[1] + sz];
  }
  return best;
}

/** Where a room's name stands in the plan and how wide it may be: in the middle, or where an angled room has most room for it. */
export function namePlace(points: readonly Vec2[], middle: Vec2, width: number): { at: Vec2; width: number } {
  if (pointInPolygon(middle, points as Vec2[]) && edgeOf(points, ...middle).far >= width / 2) return { at: middle, width };
  const { at, far } = roomiest(points);
  return far > 0 ? { at, width: Math.min(width, 1.8 * far) } : { at: middle, width };
}

/** The place just in front of a camera's lens: the camera itself may be drawn inside the wall it hangs on. */
export function lensPoint(at: { x: number; y: number; z: number }, rotation: number | null | undefined): Point {
  if (rotation === null || rotation === undefined) return [at.x, at.y, at.z];
  const a = (rotation * Math.PI) / 180;
  return [at.x - 0.2 * Math.sin(a), at.y, at.z + 0.2 * Math.cos(a)];
}

/** Where a room's name stands in its room (above its floor), or null when a wall hides it or it would lie over another room. */
export function nameSpot(eye: Point, axes: { right: Point; up: Point }, middle: Vec2, half: Vec2, room: { points: readonly Vec2[]; ground: number; top: number }, things: Obstacles, open: number): Point | null {
  const walls = { ...things, boxes: [] };
  for (const y of NAME_HEIGHTS) {
    const at: Point = [middle[0], room.ground + y, middle[1]];
    const free = [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]].every(([u, v]) => {
      const p = [0, 1, 2].map((i) => at[i] + u * half[0] * axes.right[i] + v * half[1] * axes.up[i]) as Point;
      return !covered(eye, p, walls, open) && !overOtherRoom(eye, p, room.points, room.top);
    });
    if (free) return at;
  }
  return null;
}

const NAME_HEIGHTS = [1.2, 0.6, 1.8];

/** Heights and steps (away from the viewer, sideways) that are tried when the person's own place is covered. */
const HEIGHTS = [0.9, 1.15, 1.5];
const STEPS = [[0, 0], [0.5, 0], [1, 0], [0, 0.7], [0, -0.7], [1.5, 0], [-0.5, 0], [0, 1.2], [0, -1.2], [-1, 0]];
const RING = [[0, 0], ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => [0.42 * Math.cos((i * Math.PI) / 4), 0.42 * Math.sin((i * Math.PI) / 4)])];
const FROM_WALL = 0.35;

export interface Spot {
  at: Point;
  /** The share of the marker that is free (0 to 1). */
  free: number;
}

/** Where a person's marker goes; `last` is kept as long as it is free, so the marker does not jump about. */
export function personSpot(
  person: { x: number; z: number },
  eye: Point,
  axes: { right: Point; up: Point; size: number },
  room: { points: readonly Vec2[]; ground: number; top: number },
  things: Obstacles,
  open: number,
  last: Point | null,
): Spot {
  const { right, up, size } = axes;
  const test = (at: Point): Spot => {
    let free = 0;
    for (const [u, v] of RING) {
      const p: Point = [0, 1, 2].map((i) => at[i] + (u * right[i] + v * up[i]) * size) as Point;
      if (!covered(eye, p, things, open) && !overOtherRoom(eye, p, room.points, room.top)) free++;
    }
    return { at, free: free / RING.length };
  };
  const own = standingPlace(room.points, person);
  let best: Spot = last ? test(last) : { at: [own.x, room.ground + HEIGHTS[0], own.z], free: -1 };
  if (best.free === 1) return best;
  const [vx, vz] = [own.x - eye[0], own.z - eye[2]];
  const l = Math.hypot(vx, vz) || 1;
  for (const y of HEIGHTS)
    for (const [push, side] of STEPS) {
      const [x, z] = [own.x + (vx * push - vz * side) / l, own.z + (vz * push + vx * side) / l];
      if ((push || side) && !roomyAt(room.points, x, z)) continue;
      const spot = test([x, room.ground + y, z]);
      // a clearly better place, or the first one
      if (spot.free > best.free + (best.free < 0 ? 0 : 0.15)) best = spot;
      if (spot.free === 1) return spot;
    }
  return best;
}

/** Inside the room and not against one of its walls. */
function roomyAt(points: readonly Vec2[], x: number, z: number): boolean {
  if (!pointInPolygon([x, z], points as Vec2[])) return false;
  return edgeOf(points, x, z).far >= FROM_WALL;
}

/** A person's own place; the circle people stand on around the middle may leave a narrow room, so then the nearest place in it. */
function standingPlace(points: readonly Vec2[], person: { x: number; z: number }): { x: number; z: number } {
  if (pointInPolygon([person.x, person.z], points as Vec2[])) return person;
  const { at } = edgeOf(points, person.x, person.z);
  const { at: middle, far } = roomiest(points);
  const l = Math.hypot(middle[0] - at[0], middle[1] - at[1]) || 1;
  const k = Math.min(1, Math.min(FROM_WALL, far) / l);
  const [x, z] = [at[0] + k * (middle[0] - at[0]), at[1] + k * (middle[1] - at[1])];
  return pointInPolygon([x, z], points as Vec2[]) ? { x, z } : { x: middle[0], z: middle[1] };
}
