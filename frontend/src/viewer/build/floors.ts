// Room floors with their material pattern, the slab below them, and the rims of openings cut into the floor (stairwells).

import { Color } from "three";
import { holePartInRoom, insetHole } from "../../geometry/holes.ts";
import { DIRECTIONAL_FLOOR_MATERIALS, roomOffset, type Floor, type Room, type Vec2 } from "../../model.ts";
import { ALWAYS, EDGE_SOFT, EDGE_TOP, GeoBuffer, LineBuffer, triangulate } from "../geo.ts";
import { counterClockwise } from "./outline.ts";
import { FLOOR_DIRECTION_FLAG, FLOOR_LOOK, NEON, SLAB } from "./look.ts";
import { paintCode } from "./solids.ts";
import type { FloorGeometry } from "./types.ts";

/** A floor gloss (#298) as a code for tile.y: 1 matte, 2 glossy, 0 for none. */
const glossCode = (v: string | null | undefined): number => (v === "matte" ? 1 : v === "glossy" ? 2 : 0);

export interface FloorParts {
  buffer: GeoBuffer;
  roomTris: FloorGeometry["roomTris"];
  /** The rims of the openings, to be added to the line buffer first. */
  holeLines: LineBuffer;
  /** The openings that were actually cut into some room. */
  cutHoles: Vec2[][];
}

/** The parts of the edge a -> b, each with the floor level of the room that lies against it (null: no room does). */
function neighbourParts(a: Vec2, b: Vec2, own: Room, rooms: Room[]): [Vec2, Vec2, number | null][] {
  const [dx, dz] = [b[0] - a[0], b[1] - a[1]];
  const len = Math.hypot(dx, dz);
  if (len < 1e-6) return [];
  const along = (p: Vec2) => ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / len;
  const across = (p: Vec2) => Math.abs((p[0] - a[0]) * dz - (p[1] - a[1]) * dx) / len;
  const covers: [number, number, number][] = [];
  for (const other of rooms) {
    if (other === own || other.points.length < 3) continue;
    const ring = counterClockwise(other.points);
    ring.forEach((c, j) => {
      const d = ring[(j + 1) % ring.length];
      // shortcut: only edges within 2 cm of the line count, so rooms drawn further apart (a gap) get the full step; closeGaps handles gaps
      if (across(c) > 0.02 || across(d) > 0.02) return;
      // shortcut: a nested room of the same level still gets its own inner-edge face, as before; fix if nested rooms with levels turn up
      // only a room on the other side of the line (running against this edge) is a neighbour, not one nested on the same side
      if ((d[0] - c[0]) * dx + (d[1] - c[1]) * dz >= 0) return;
      const [t0, t1] = [Math.max(0, Math.min(along(c), along(d))), Math.min(len, Math.max(along(c), along(d)))];
      if (t1 - t0 > 0.01) covers.push([t0, t1, roomOffset(other)]);
    });
  }
  const cuts = [...new Set([0, len, ...covers.flatMap(([t0, t1]) => [t0, t1])])].sort((p, q) => p - q);
  const at = (t: number): Vec2 => [a[0] + (dx * t) / len, a[1] + (dz * t) / len];
  return cuts.slice(0, -1).flatMap((t0, k): [Vec2, Vec2, number | null][] => {
    const t1 = cuts[k + 1];
    if (t1 - t0 < 1e-4) return [];
    const hit = covers.find(([c0, c1]) => c0 <= t0 + 1e-6 && c1 >= t1 - 1e-6);
    // a sliver left by a neighbour corner a few millimetres off is not a step
    if (!hit && t1 - t0 < 0.01) return [];
    return [[at(t0), at(t1), hit ? hit[2] : null]];
  });
}

export function buildFloors(floor: Floor, holes: Vec2[][]): FloorParts {
  const buffer = new GeoBuffer(true, true);
  const roomTris: FloorGeometry["roomTris"] = [];
  const holeLines = new LineBuffer();
  const cutHoles: Vec2[][] = [];
  const slab = new Color(NEON.slab);

  /** The slab's side faces along a ring, from `y0` up to `y1`. */
  const slabSides = (ring: Vec2[], y1 = 0, y0 = y1 - SLAB) => {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length];
      buffer.tri([a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], slab);
      buffer.tri([a[0], y0, a[1]], [b[0], y1, b[1]], [b[0], y0, b[1]], slab);
    });
  };

  for (const room of floor.rooms) {
    if (room.points.length < 3) continue;
    const outline = counterClockwise(room.points);
    const look = FLOOR_LOOK[room.floor_material] ?? FLOOR_LOOK.wood;
    const top = new Color(look.color);
    // a floor tone (#263) rides on tile.x as 4 * its paint code: x mod 4 stays the atlas tile, the vertex colour stays the look's
    // the gloss (#298) rides on tile.y the same way: row + 4 * its code (1 matte, 2 glossy)
    const direction = room.floor_direction;
    const customDirection = DIRECTIONAL_FLOOR_MATERIALS.has(room.floor_material) && typeof direction === "number" && Number.isFinite(direction);
    const angle = customDirection ? (direction * Math.PI) / 180 : 0;
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    // Rotate the sampling coordinates against the chosen laying direction. Positions, cuts and slab sides stay unchanged.
    const uv = ([x, z]: Vec2): Vec2 => customDirection ? [x * cos + z * sin, z * cos - x * sin] : [x, z];
    const tile: [number, number] = [look.tile[0] + 4 * paintCode(room.floor_color), look.tile[1] + 4 * glossCode(room.floor_gloss) + (customDirection ? FLOOR_DIRECTION_FLAG : 0)];
    // an opening snapped to the room's edge is still cut, a few millimetres in from it
    // one that runs over the room's edge (a stair under the line between two rooms) is cut where it lies in the room (#116)
    const inside = holes.flatMap((h) => {
      const part = holePartInRoom(h, outline);
      return part ? [insetHole(part, 0.003)] : [];
    });
    cutHoles.push(...inside);
    const corners = [...outline, ...inside.flat()];
    const start = buffer.count;
    // a room on its own level (a sunken entrance, a split level): its floor lies lower or higher
    const y = roomOffset(room);
    for (const [i, j, k] of triangulate(outline, inside)) {
      const [a, b, c] = [corners[i], corners[j], corners[k]];
      buffer.tri([a[0], y, a[1]], [c[0], y, c[1]], [b[0], y, b[1]], top, top, top, [...uv(a), ...uv(c), ...uv(b)], ALWAYS, tile);
    }
    roomTris.push({ roomId: room.id, start, end: buffer.count, color: look.color });
    slabSides(outline, y);
    // the step to the floor around it, seen from both sides: along an edge it shares with another room only up to that room's
    // level (none between rooms of one level, #256), along a free edge up to the floor's level
    outline.forEach((a, i) => {
      const b = outline[(i + 1) % outline.length];
      for (const [p, q, yn] of neighbourParts(a, b, room, floor.rooms)) {
        const [lo, hi] = yn === null ? [Math.min(0, y), Math.max(0, y)] : [y, yn];
        // a shared step belongs to the lower room, the higher one leaves it out
        if (hi - lo > 0.005 && (yn === null || y < yn)) slabSides([p, q], hi, lo);
      }
    });
    for (const hole of inside) {
      // The hole's inner faces look into the hole and close the slab at the room's own level,
      // including a raised floor's buildup down to the base level.
      const bottom = Math.min(0, y - SLAB);
      slabSides([...counterClockwise(hole)].reverse(), y, bottom);
      hole.forEach((a, i) => {
        const b = hole[(i + 1) % hole.length];
        // a bright rim like the walls' tops, so the opening reads from above
        holeLines.seg([a[0], y + 0.006, a[1]], [b[0], y + 0.006, b[1]], EDGE_TOP);
        holeLines.seg([a[0], bottom, a[1]], [b[0], bottom, b[1]], EDGE_SOFT);
      });
    }
  }
  return { buffer, roomTris, holeLines, cutHoles };
}
