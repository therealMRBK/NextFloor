// Where a point drawn in the plan lands: on a corner of another room, on another room's wall (so walls can meet in a T), or on the
// grid, lined up with other corners along each axis. Drawing can also land on where a slanting wall would run on (#252).

import type { FreeWall, Room, Vec2 } from "../../../model.ts";
import type { Guides } from "../canvas/draft.ts";

const thousandths = (v: number) => Math.round(v * 1000) / 1000;

export interface SnapOptions {
  rooms: readonly Room[];
  /** The grid step in metres. */
  grid: number;
  /** How close a point must be to something to snap to it, in metres. */
  reach: number;
  /** Free-standing walls: their ends are corners to snap and line up with too (#252). */
  walls?: readonly Pick<FreeWall, "id" | "a" | "b">[];
  /** The end of a free wall being dragged: that end is not something to snap to (its other end is). */
  skipWall?: { id: string; end: "a" | "b" };
  /** A room (or one corner of it) that is being moved and so is not something to snap to. */
  skip?: { roomId: string; index?: number };
  /** Also snap to where the slanting walls would run on, and where those lines cross (drawing and dragging corners, #252). */
  extend?: boolean;
}

export interface Snapped {
  point: Vec2;
  guides: Guides;
}

const distance = (a: Vec2, b: Vec2) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** The nearest corner of the other rooms within reach, if any. */
function nearestCorner(corners: readonly Vec2[], p: Vec2, reach: number): Vec2 | null {
  let best: Vec2 | null = null;
  let bestDistance = reach;
  for (const corner of corners) {
    const d = distance(corner, p);
    if (d < bestDistance) [best, bestDistance] = [corner, d];
  }
  return best;
}

/** The point on a wall of another room that is nearest to p, within reach. Walls along an axis are held to the grid. */
function nearestOnWall(rooms: readonly Room[], p: Vec2, o: SnapOptions): Vec2 | null {
  let best: Vec2 | null = null;
  let bestDistance = o.reach;
  for (const room of rooms) {
    if (o.skip && room.id === o.skip.roomId) continue;
    room.points.forEach((a, i) => {
      const b = room.points[(i + 1) % room.points.length];
      const [dx, dz] = [b[0] - a[0], b[1] - a[1]];
      const squared = dx * dx + dz * dz;
      if (squared < 1e-9) return;
      const along = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / squared;
      if (along <= 0 || along >= 1) return;
      const foot: Vec2 = [a[0] + along * dx, a[1] + along * dz];
      const d = distance(foot, p);
      const within = (v: number, lo: number, hi: number) => Math.min(Math.max(v, Math.min(lo, hi)), Math.max(lo, hi));
      if (Math.abs(dz) < 1e-9) foot[0] = within(Math.round(foot[0] / o.grid) * o.grid, a[0], b[0]);
      if (Math.abs(dx) < 1e-9) foot[1] = within(Math.round(foot[1] / o.grid) * o.grid, a[1], b[1]);
      if (d < bestDistance) [best, bestDistance] = [foot, d];
    });
  }
  return best;
}

/** The grid point nearest to p, pulled onto the x or z of any corner that is within reach along that axis. */
function gridOrAligned(corners: readonly Vec2[], p: Vec2, o: SnapOptions): Snapped {
  const point: Vec2 = [thousandths(Math.round(p[0] / o.grid) * o.grid), thousandths(Math.round(p[1] / o.grid) * o.grid)];
  const guides: Guides = {};
  let [nearX, nearZ] = [o.reach, o.reach];
  for (const corner of corners) {
    if (Math.abs(corner[0] - p[0]) < nearX) {
      nearX = Math.abs(corner[0] - p[0]);
      point[0] = corner[0];
      guides.x = corner[0];
    }
    if (Math.abs(corner[1] - p[1]) < nearZ) {
      nearZ = Math.abs(corner[1] - p[1]);
      point[1] = corner[1];
      guides.z = corner[1];
    }
  }
  return { point, guides };
}

type Line = [Vec2, Vec2];

/** The slanting walls of the rooms as lines to run on: not those of a room being moved, nor the two at a corner being dragged. */
function slantedWalls(o: SnapOptions): Line[] {
  const lines: Line[] = [];
  for (const room of o.rooms) {
    const n = room.points.length;
    room.points.forEach((a, i) => {
      const b = room.points[(i + 1) % n];
      if (o.skip && room.id === o.skip.roomId && (o.skip.index === undefined || o.skip.index === i || o.skip.index === (i + 1) % n)) return;
      if (Math.abs(a[0] - b[0]) > 1e-6 && Math.abs(a[1] - b[1]) > 1e-6) lines.push([a, b]);
    });
  }
  return lines;
}

/** Where two lines cross, or null when they run side by side. */
function crossing([a, b]: Line, [c, d]: Line): Vec2 | null {
  const [r, s] = [[b[0] - a[0], b[1] - a[1]], [d[0] - c[0], d[1] - c[1]]];
  const den = r[0] * s[1] - r[1] * s[0];
  if (Math.abs(den) < 1e-9) return null;
  const t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den;
  return [a[0] + t * r[0], a[1] + t * r[1]];
}

/** The point on a line (run on past its ends) nearest to p. */
function footOn(p: Vec2, [a, b]: Line): Vec2 {
  const [dx, dz] = [b[0] - a[0], b[1] - a[1]];
  const k = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz);
  return [a[0] + k * dx, a[1] + k * dz];
}

/** A point on a slanting wall's line within reach: preferably where it crosses another such line or the x or z of a corner. */
function onRunOn(corners: readonly Vec2[], p: Vec2, o: SnapOptions): Snapped | null {
  const near = slantedWalls(o).filter((l) => distance(footOn(p, l), p) < o.reach);
  const hits: { at: Vec2 | null; guides: Guides }[] = [];
  near.forEach((l, i) => {
    for (const m of near.slice(i + 1)) hits.push({ at: crossing(l, m), guides: { lines: [l, m] } });
    for (const c of corners) {
      if (Math.abs(c[0] - p[0]) < o.reach) hits.push({ at: crossing(l, [c, [c[0], c[1] + 1]]), guides: { lines: [l], x: c[0] } });
      if (Math.abs(c[1] - p[1]) < o.reach) hits.push({ at: crossing(l, [c, [c[0] + 1, c[1]]]), guides: { lines: [l], z: c[1] } });
    }
  });
  let best: Snapped | null = null;
  let bestDistance = o.reach;
  for (const { at, guides } of hits) {
    if (!at || distance(at, p) >= bestDistance) continue;
    bestDistance = distance(at, p);
    const point: Vec2 = [thousandths(at[0]), thousandths(at[1])];
    best = { point, guides: { point, ...guides } };
  }
  if (best || !near.length) return best;
  const line = near.reduce((x, y) => (distance(footOn(p, x), p) <= distance(footOn(p, y), p) ? x : y));
  const foot = footOn(p, line);
  return { point: [thousandths(foot[0]), thousandths(foot[1])], guides: { lines: [line] } };
}

export function snapToPlan(p: Vec2, o: SnapOptions): Snapped {
  const corners = [
    ...o.rooms.flatMap((room) => room.points.filter((_, i) => !(o.skip && room.id === o.skip.roomId && (o.skip.index === undefined || o.skip.index === i)))),
    ...(o.walls ?? []).flatMap((w) => [w.a, w.b].filter((_, i) => !(o.skipWall && w.id === o.skipWall.id && o.skipWall.end === (i ? "b" : "a")))),
  ];
  const corner = nearestCorner(corners, p, o.reach);
  if (corner) return { point: [corner[0], corner[1]], guides: { point: corner } };
  const wall = nearestOnWall(o.rooms, p, o);
  if (wall) return { point: [thousandths(wall[0]), thousandths(wall[1])], guides: { point: wall } };
  return (o.extend && onRunOn(corners, p, o)) || gridOrAligned(corners, p, o);
}
