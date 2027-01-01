// Fold buckets of the walls, and the openings resolved onto their walls.

import { collinearRun, crossesTees, locateOpening, openingHost, runSpanOn, wallsAcross, type Wall } from "../../geometry/walls.ts";
import { pointInPolygon, roomOffset, type Floor, type Vec2 } from "../../model.ts";
import { roomViewSource } from "../../room-view-source.ts";
import { SECTORS } from "./look.ts";
import { unit } from "./outline.ts";
import type { OpeningInfo, Span } from "./types.ts";

/**
 * How tall a wall stands: its own height (a low wall, a counter), else the floor height. It may rise above the floor height:
 * the wall of a room whose ceiling reaches into the floor above (#55), or a sloping wall, whose highest point this is.
 */
export const wallHeight = (wall: Wall, floorHeight: number): number =>
  wall.heightEnd === undefined ? (wall.height ?? floorHeight) : Math.max(wall.height ?? floorHeight, wall.heightEnd);

/**
 * Sorts the walls into buckets by the direction they face: all interior walls are one bucket, exterior walls fall into
 * compass sectors. A bucket is what folds away together.
 */
export function bucketWalls(walls: Wall[], floor?: Floor): { buckets: (Vec2 | null)[]; wallBucket: Map<Wall, number> } {
  const visible = floor && roomViewSource(floor) && new Set(floor.rooms.map((r) => r.id));
  const indexOfKey = new Map<string, number>();
  const buckets: (Vec2 | null)[] = [];
  const wallBucket = new Map<Wall, number>();
  for (const wall of walls) {
    let key = "interior";
    let normal: Vec2 | null = null;
    // A cut boundary folds away from the visible room but keeps its interior geometry.
    const left = !!wall.roomLeft && visible?.has(wall.roomLeft);
    const right = !!wall.roomRight && visible?.has(wall.roomRight);
    if (wall.exterior || (visible && left !== right)) {
      const [dx, dz] = [wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]];
      const length = Math.hypot(dx, dz) || 1;
      const out: Vec2 = right ? [-dz / length, dx / length] : [dz / length, -dx / length];
      const sector = ((Math.round((Math.atan2(out[1], out[0]) / (2 * Math.PI)) * SECTORS) % SECTORS) + SECTORS) % SECTORS;
      key = `s${sector}`;
      const angle = (sector / SECTORS) * 2 * Math.PI;
      normal = [Math.cos(angle), Math.sin(angle)];
    }
    if (!indexOfKey.has(key)) {
      indexOfKey.set(key, buckets.length);
      buckets.push(normal);
    }
    wallBucket.set(wall, indexOfKey.get(key)!);
  }
  return { buckets, wallBucket };
}

/** The roof limits of a floor's walls: the top of a wall at a point, and the lowest top along a stretch of a wall. */
export function roofLimits(roofUnder?: (x: number, z: number) => number | null) {
  /** The top of a wall at a point: its own height, or the roof above when that is lower. */
  const topAt = (x: number, z: number, height: number): number => {
    const roof = roofUnder ? roofUnder(x, z) : null;
    return roof === null ? height : Math.max(0.05, Math.min(height, roof));
  };
  /** The lowest wall top along a stretch of a wall (sampled), for openings and the top edge line. */
  const lowestTop = (a: Vec2, axis: Vec2, s0: number, s1: number, height: number): number => {
    if (!roofUnder) return height;
    const samples = Math.max(2, Math.ceil((s1 - s0) / 0.25) + 1);
    let lowest = height;
    for (let i = 0; i < samples; i++) {
      const s = s0 + ((s1 - s0) * i) / (samples - 1);
      lowest = Math.min(lowest, topAt(a[0] + axis[0] * s, a[1] + axis[1] * s, height));
    }
    return lowest;
  };
  return { topAt, lowestTop };
}

/** The bottom edge of a hanging free wall (#114) above a point: straight from bottom[0] at a to bottom[1] at b; null for a wall on the floor. */
export function wallBottomAt(wall: Wall): ((x: number, z: number) => number) | null {
  const hang = wall.bottom;
  if (!hang) return null;
  const length = Math.hypot(wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]);
  const axis = unit([wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]]);
  return (x, z) => {
    const t = length > 1e-9 ? ((x - wall.a[0]) * axis[0] + (z - wall.a[1]) * axis[1]) / length : 0;
    return hang[0] + (hang[1] - hang[0]) * Math.max(0, Math.min(1, t));
  };
}

/** The tops of one wall: its highest point, the top at a point, and the lowest top along a stretch, with a sloping wall's slope and the roof above both counted. */
export function wallTops(wall: Wall, floorHeight: number, limits: ReturnType<typeof roofLimits>) {
  const H = wallHeight(wall, floorHeight);
  const length = Math.hypot(wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]);
  const axis = unit([wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]]);
  if (wall.heightEnd === undefined) return { H, varies: false, topAt: (x: number, z: number) => limits.topAt(x, z, H), lowestTop: (s0: number, s1: number) => limits.lowestTop(wall.a, axis, s0, s1, H) };
  const [h0, h1] = [wall.height ?? floorHeight, wall.heightEnd];
  /** The height of the sloping top above a point: straight from h0 at a to h1 at b. */
  const slopeAt = (x: number, z: number): number => {
    const t = length > 1e-9 ? ((x - wall.a[0]) * axis[0] + (z - wall.a[1]) * axis[1]) / length : 0;
    return h0 + (h1 - h0) * Math.max(0, Math.min(1, t));
  };
  const topAt = (x: number, z: number) => limits.topAt(x, z, slopeAt(x, z));
  const lowestTop = (s0: number, s1: number): number => {
    const samples = Math.max(2, Math.ceil((s1 - s0) / 0.25) + 1);
    let lowest = Infinity;
    for (let i = 0; i < samples; i++) {
      const s = s0 + ((s1 - s0) * i) / (samples - 1);
      lowest = Math.min(lowest, topAt(wall.a[0] + axis[0] * s, wall.a[1] + axis[1] * s));
    }
    return lowest;
  };
  return { H, varies: true, topAt, lowestTop };
}

/** A free wall with a room on just one side: whether that side is the left of the wall (null: rooms on both sides or none). */
function freeWallRoomLeft(floor: Floor, wall: Wall, leftNormal: Vec2, s: number): boolean | null {
  const axis = unit([wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]]);
  const at = (side: number, d: number): boolean => {
    const p: Vec2 = [wall.a[0] + axis[0] * s + leftNormal[0] * d * side, wall.a[1] + axis[1] * s + leftNormal[1] * d * side];
    return floor.rooms.some((r) => pointInPolygon(p, r.points));
  };
  // the nearest room within about a metre and a half (a wall may stand a little apart from the room it closes off)
  for (const gap of [0.25, 0.6, 1, 1.5]) {
    const d = Math.max(wall.left, wall.right) + gap;
    const [left, right] = [at(1, d), at(-1, d)];
    if (left !== right) return left;
    if (left) return null;
  }
  return null;
}

/** Puts every opening onto its wall: its span along the wall, the side the room is on, its sill and top. */
export function placeOpenings(floor: Floor, walls: Wall[], wallBucket: Map<Wall, number>, limits: ReturnType<typeof roofLimits>): { openings: OpeningInfo[]; spans: Map<Wall, Span[]> } {
  const source = roomViewSource(floor)?.floor;
  const originals = source && new Map(source.openings.map((o) => [o.id, o]));
  const spans = new Map<Wall, Span[]>();
  const openings: OpeningInfo[] = [];
  for (const o of floor.openings) {
    const host = openingHost(o, floor.rooms, floor.walls ?? []);
    const hit = host && locateOpening(walls, o, host);
    if (!host || !hit) continue;
    const { wall, s } = hit;
    const axis = unit([wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]]);
    const length = Math.hypot(wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]);
    // the opening may reach over the joints into the walls that continue this one in line, e.g. into a sloping wall (#184)
    const run = collinearRun(walls, wall, crossesTees(o, wall));
    const ends = run.flatMap((r) => [r.from, r.from + r.dir * Math.hypot(r.wall.b[0] - r.wall.a[0], r.wall.b[1] - r.wall.a[1])]);
    const [lo, hi] = [Math.min(...ends), Math.max(...ends)];
    const width = Math.min(o.width, hi - lo);
    const s0 = Math.max(lo, Math.min(hi - width, s - width / 2));
    const leftNormal: Vec2 = [-axis[1], axis[0]];
    // in a free wall the "room" side is the side a room of the floor lies on, else the left of the wall as drawn (#213)
    const hp = host.room.points;
    const drawnLeft = wall.free ? freeWallRoomLeft(source ?? floor, wall, leftNormal, s) ?? axis[0] * (hp[1][0] - hp[0][0]) + axis[1] * (hp[1][1] - hp[0][1]) > 0 : wall.roomLeft === o.room_id;
    // a window can be turned round by hand when the plan has its sides the other way (#213)
    const roomOnLeft = o.type === "window" && o.swing === "out" ? !drawnLeft : drawnLeft;
    const toRoom: Vec2 = roomOnLeft ? leftNormal : [-leftNormal[0], -leftNormal[1]];
    // sill and top count from the floor of the opening's room, which may lie on its own level (#57)
    // The visible side controls the drawing direction, not the lower clamp on a sunken doorway.
    const original = originals?.get(o.id) ?? o;
    const level = roomOffset((source ?? floor).rooms.find((r) => r.id === original.room_id));
    const runTops = run.map((r) => ({ r, tops: wallTops(r.wall, floor.height, limits) }));
    /** The wall of the run at a point along it (the first one reaching it), with its tops. */
    const topsAt = (u: number) => runTops.find(({ r }) => runSpanOn(r, u - 1e-6, u + 1e-6) !== null) ?? runTops[0];
    // a glass wall that follows the roof (#183) reaches up to the underside above each point of it, so its top is the highest of those
    const follow = !!o.to_roof && o.type === "window" && o.style === "glass_wall";
    const roofAt = (u: number) => {
      const s = s0 + Math.max(0, Math.min(width, u));
      // 2 mm under the roof: the hole in the wall goes up to the highest point, the glass must meet the roof line
      return topsAt(s).tops.topAt(wall.a[0] + axis[0] * s, wall.a[1] + axis[1] * s) - 0.002;
    };
    const samples = Math.max(2, Math.ceil(width / 0.25) + 1);
    const top = follow
      ? Math.max(...Array.from({ length: samples }, (_, i) => roofAt((width * i) / (samples - 1))))
      : Math.min(
          ...runTops.map(({ r, tops }) => {
            const part = runSpanOn(r, s0, s0 + width);
            return part ? tops.lowestTop(part[0], part[1]) : Infinity;
          }),
          level + original.sill + o.height + 0.02,
        ) - 0.02;
    const sill = Math.max(Math.min(0, level), Math.min(level + original.sill, top - 0.1));
    // looking at the wall from the room, "right" is (toRoom.z, -toRoom.x)
    const right: Vec2 = [toRoom[1], -toRoom[0]];
    const startIsLeft = axis[0] * right[0] + axis[1] * right[1] > 0;
    const info: OpeningInfo = {
      opening: o,
      bucket: wallBucket.get(wall)!,
      start: [wall.a[0] + axis[0] * s0, wall.a[1] + axis[1] * s0],
      axis,
      width,
      toRoom,
      faceRoom: roomOnLeft ? wall.left : wall.right,
      faceOut: roomOnLeft ? wall.right : wall.left,
      sill,
      top,
      ...(follow ? { topAt: roofAt } : {}),
      hingeAtStart: (o.hinge === "left") === startIsLeft,
      exterior: wall.exterior,
    };
    openings.push(info);
    // on its own wall the span stops at the wall's ends; what reaches over goes to the walls in line (wallsAcross below)
    spans.set(wall, [...(spans.get(wall) ?? []), { s0: Math.max(0, s0), s1: Math.min(length, s0 + width), sill, top, info }]);
    // the walls in line with it get their part of the hole, also for a glass pane (#184)
    for (const r of run.slice(1)) {
      const part = runSpanOn(r, s0, s0 + width);
      if (part) spans.set(r.wall, [...(spans.get(r.wall) ?? []), { s0: part[0], s1: part[1], sill, top, info }]);
    }
    // a neighbour's wall right in front of it (rooms drawn a little apart) gets the same hole, or it closes the door from the other side (#247)
    if (!o.front) for (const other of wallsAcross(walls, wall, s0, s0 + width).filter((x) => !run.some((r) => r.wall === x.wall))) spans.set(other.wall, [...(spans.get(other.wall) ?? []), { s0: other.s0, s1: other.s1, sill, top, info }]);
  }
  return { openings, spans };
}
