// Snapping furniture to a wall: the back (or a side, when it stands sideways) turns to the nearest wall and the piece sits
// flush with the wall face. The faces are those of the walls the plan builds. Shared by the 2D editor and by furnishing in 3D.

import { pointInPolygon, type Floor, type Furniture, type Room, type Vec2 } from "../model.ts";
import { dot, norm, sub } from "./vec2.ts";
import { floorWalls, type Wall, type WallSettings } from "./walls.ts";

/** Furniture closer than this to a wall snaps against it (metres). */
export const WALL_SNAP = 0.25;

const thousandths = (v: number) => Math.round(v * 1000) / 1000;
const roomAt = (floor: Floor, x: number, z: number): Room | undefined => floor.rooms.find((r) => r.points.length >= 3 && pointInPolygon([x, z], r.points));

/**
 * A point dragged from (x0, z0) to (x, z) stays in the room it started in. Outside that room's polygon the move slides
 * along the wall (only x or only z changes), or stops. Things that start outside every room move freely.
 */
export function keepInRoom(floor: Floor, x0: number, z0: number, x: number, z: number): [number, number] {
  const room = roomAt(floor, x0, z0);
  if (!room) return [x, z];
  const inside = (px: number, pz: number) => pointInPolygon([px, pz], room.points);
  if (inside(x, z)) return [x, z];
  if (inside(x, z0)) return [x, z0];
  if (inside(x0, z)) return [x0, z];
  return [x0, z0];
}

const angleBetween = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180);

/** Where a piece of furniture standing in a room would stand when snapped to the nearest wall, or null when no wall is close enough. */
export function snapToWall(floor: Floor, f: Furniture, settings: WallSettings, reach = WALL_SNAP): { x: number; z: number; rotation: number } | null {
  const s = wallSnap(floor, f, settings, reach);
  return s && { x: s.x, z: s.z, rotation: s.rotation };
}

/**
 * As snapToWall, and the normal of the face it sits against (pointing into the room). The faces are those of the walls around
 * the piece's room, on the room's side, and of the free walls standing in it: the thickness set on an edge and rooms drawn by
 * their inner faces count, a hanging free wall does not. `walls` saves building them again when the caller has them.
 */
export function wallSnap(
  floor: Floor,
  f: Furniture,
  settings: WallSettings,
  reach = WALL_SNAP,
  walls: readonly Wall[] = floorWalls(floor, settings),
): { x: number; z: number; rotation: number; normal: Vec2 } | null {
  const room = roomAt(floor, f.x, f.z);
  if (!room) return null;
  let best: { x: number; z: number; rotation: number; normal: Vec2; gap: number } | null = null;
  for (const w of walls) {
    if (w.bottom || (w.roomLeft !== room.id && w.roomRight !== room.id)) continue;
    const length = norm(sub(w.b, w.a));
    if (length < 0.3) continue;
    const along: Vec2 = [(w.b[0] - w.a[0]) / length, (w.b[1] - w.a[1]) / length];
    const position = dot(sub([f.x, f.z], w.a), along);
    if (position < 0 || position > length) continue;
    // the face on the room's side (a free wall has the room on both sides: the piece's side), its normal into the room
    const left: Vec2 = [-along[1], along[0]];
    const side = dot(sub([f.x, f.z], w.a), left);
    const onLeft = w.roomLeft === room.id && (w.roomRight !== room.id || side >= 0);
    const normal: Vec2 = onLeft ? left : [-left[0], -left[1]];
    const distance = (onLeft ? side : -side) - (onLeft ? w.left : w.right);
    // the rotation that turns the back to the wall (the front looks along the normal)
    const back = (Math.atan2(-normal[0], normal[1]) * 180) / Math.PI;
    const choices = [
      { rotation: back, extent: f.d / 2 },
      { rotation: back + 90, extent: f.w / 2 },
      { rotation: back - 90, extent: f.w / 2 },
    ];
    const choice = choices.reduce((p, q) => (angleBetween(f.rotation, q.rotation) < angleBetween(f.rotation, p.rotation) ? q : p));
    if (angleBetween(f.rotation, choice.rotation) > 50) continue;
    const gap = distance - choice.extent;
    if (Math.abs(gap) > reach || (best && Math.abs(gap) >= Math.abs(best.gap))) continue;
    best = { x: thousandths(f.x - normal[0] * gap), z: thousandths(f.z - normal[1] * gap), rotation: ((Math.round(choice.rotation) % 360) + 360) % 360, normal, gap };
  }
  return best && { x: best.x, z: best.z, rotation: best.rotation, normal: best.normal };
}
