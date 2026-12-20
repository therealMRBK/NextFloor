// Where a point drawn in the plan lands: on a corner of another room, on another room's wall (so walls can meet in a T), or on the
// grid, lined up with other corners along each axis. Drawing can also land on where a slanting wall would run on (#252).

import { pointInPolygon, signedArea, type FreeWall, type Opening, type Room, type Vec2 } from "../../../model.ts";
import { locateOpening, openingHost, pointOnRoomEdge, wallsAcross, type Wall } from "../../../geometry/walls.ts";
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
  /** Rendered outlines of free-standing walls; used by the ruler so it measures visible faces, not only centre lines. */
  wallEdges?: readonly { wallId: string; a: Vec2; b: Vec2 }[];
  /** Actual opening jambs remain valid ruler targets while the pointer is inside a masked opening. */
  wallJambEdges?: readonly { wallId: string; a: Vec2; b: Vec2 }[];
  /** Visible free-wall endpoints, cached by the editor for the current plan revision. */
  visibleWallEndpoints?: readonly Vec2[];
  /** Footprints used to keep ruler alignment guides out of wall mass that occludes its outline. */
  wallAreas?: readonly { wallId: string; footprint: readonly Vec2[]; free?: boolean }[];
  /** Visible union outline of wall footprints, for crossings that must not use internal seams. */
  wallAreaEdges?: readonly { wallId: string; a: Vec2; b: Vec2 }[];
  /** Opening polygons drawn above all walls; no point target inside them is visible. */
  wallGapPolygons?: readonly Vec2[][];
}

/** Contour edges of the visible union of free-wall footprints; overlapping/interior seams are removed. */
export function visibleFreeWallEdges(
  walls: readonly { wallId: string; footprint: readonly Vec2[] }[],
  occluders: readonly { wallId: string; footprint: readonly Vec2[] }[] = walls,
): NonNullable<SnapOptions["wallEdges"]> {
  const cross = (a: Vec2, b: Vec2) => a[0] * b[1] - a[1] * b[0];
  const pointOnSegment = (p: Vec2, a: Vec2, b: Vec2) => {
    const ab: Vec2 = [b[0] - a[0], b[1] - a[1]];
    const ap: Vec2 = [p[0] - a[0], p[1] - a[1]];
    return Math.abs(cross(ab, ap)) < 1e-7 && ap[0] * (p[0] - b[0]) + ap[1] * (p[1] - b[1]) <= 1e-7;
  };
  const cutsFor = (a: Vec2, b: Vec2, c: Vec2, d: Vec2) => {
    const r: Vec2 = [b[0] - a[0], b[1] - a[1]];
    const s: Vec2 = [d[0] - c[0], d[1] - c[1]];
    const q: Vec2 = [c[0] - a[0], c[1] - a[1]];
    const den = cross(r, s);
    if (Math.abs(den) < 1e-9) {
      if (Math.abs(cross(q, r)) >= 1e-7) return [];
      const length = r[0] * r[0] + r[1] * r[1];
      return length < 1e-12 ? [] : [0, 1, ((c[0] - a[0]) * r[0] + (c[1] - a[1]) * r[1]) / length, ((d[0] - a[0]) * r[0] + (d[1] - a[1]) * r[1]) / length].filter((t) => t >= 0 && t <= 1);
    }
    const t = cross(q, s) / den;
    const u = cross(q, r) / den;
    return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [t] : [];
  };
  const edges: NonNullable<SnapOptions["wallEdges"]>[number][] = [];
  const candidateIds = new Set(walls.map((wall) => wall.wallId));
  const areas = occluders.map((area) => ({
    ...area,
    bounds: {
      x0: Math.min(...area.footprint.map(([x]) => x)), x1: Math.max(...area.footprint.map(([x]) => x)),
      z0: Math.min(...area.footprint.map(([, z]) => z)), z1: Math.max(...area.footprint.map(([, z]) => z)),
    },
  }));
  const overlaps = (a: { x0: number; x1: number; z0: number; z1: number }, b: { x0: number; x1: number; z0: number; z1: number }) =>
    a.x0 <= b.x1 + 1e-7 && a.x1 + 1e-7 >= b.x0 && a.z0 <= b.z1 + 1e-7 && a.z1 + 1e-7 >= b.z0;
  for (const wall of walls) {
    wall.footprint.forEach((a, i) => {
      const b = wall.footprint[(i + 1) % wall.footprint.length];
      const edgeBounds = { x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), z0: Math.min(a[1], b[1]), z1: Math.max(a[1], b[1]) };
      const nearby = areas.filter((area) => area.wallId !== wall.wallId && overlaps(edgeBounds, area.bounds));
      const cuts = [0, 1];
      for (const other of nearby) {
        other.footprint.forEach((c, j) => cuts.push(...cutsFor(a, b, c, other.footprint[(j + 1) % other.footprint.length])));
      }
      cuts.sort((x, y) => x - y);
      const unique = cuts.filter((t, j) => j === 0 || Math.abs(t - cuts[j - 1]) > 1e-7);
      for (let j = 0; j < unique.length - 1; j++) {
        const [t0, t1] = [unique[j], unique[j + 1]];
        if (t1 - t0 < 1e-7) continue;
        const mid: Vec2 = [a[0] + (t0 + t1) / 2 * (b[0] - a[0]), a[1] + (t0 + t1) / 2 * (b[1] - a[1])];
        const hidden = nearby.some((other) => {
          const current: Vec2 = [b[0] - a[0], b[1] - a[1]];
          const shared = other.footprint.flatMap((c, k) => {
            const d = other.footprint[(k + 1) % other.footprint.length];
            if (!pointOnSegment(mid, c, d)) return [];
            return [{ c, d }];
          });
          if (shared.length) return shared.some(({ c, d }) => {
            const sameFacing = current[0] * (d[0] - c[0]) + current[1] * (d[1] - c[1]) > 0;
            return !sameFacing || (candidateIds.has(other.wallId) && wall.wallId > other.wallId);
          });
          return pointInPolygon(mid, other.footprint);
        });
        if (hidden) continue;
        edges.push({ wallId: wall.wallId, a: [a[0] + t0 * (b[0] - a[0]), a[1] + t0 * (b[1] - a[1])], b: [a[0] + t1 * (b[0] - a[0]), a[1] + t1 * (b[1] - a[1])] });
      }
    });
  }
  return edges;
}

export interface FreeWallOpeningGeometry {
  /** Ranges cut out of each free-wall face by the rendered opening gap. */
  spans: ReadonlyMap<string, readonly [number, number][]>;
  /** Visible cross-wall edges at the actual opening boundaries. */
  jambEdges: readonly NonNullable<SnapOptions["wallEdges"]>[number][];
  /** The rendered plan-view gap polygons, including any walls crossed by the opening. */
  gapPolygons: readonly Vec2[][];
  /** Rendered wall footprints let us recover mask edges when a polygon corner splits a contour hit. */
  wallAreas: readonly { wallId: string; footprint: readonly Vec2[] }[];
}

const cross = (a: Vec2, b: Vec2) => a[0] * b[1] - a[1] * b[0];

function onSegment(point: Vec2, a: Vec2, b: Vec2): boolean {
  const side: Vec2 = [b[0] - a[0], b[1] - a[1]];
  const offset: Vec2 = [point[0] - a[0], point[1] - a[1]];
  return Math.abs(cross(side, offset)) < 1e-7 && offset[0] * (point[0] - b[0]) + offset[1] * (point[1] - b[1]) <= 1e-7;
}

function insidePolygon(point: Vec2, polygon: readonly Vec2[]): boolean {
  return pointInPolygon(point, polygon) && !polygon.some((a, i) => onSegment(point, a, polygon[(i + 1) % polygon.length]));
}

function coveredByGap(point: Vec2, polygons: readonly Vec2[][]): boolean {
  return polygons.some((polygon) => insidePolygon(point, polygon) || polygon.some((a, i) => onSegment(point, a, polygon[(i + 1) % polygon.length])));
}

function coveredByMultipleGaps(point: Vec2, polygons: readonly Vec2[][]): boolean {
  return polygons.filter((polygon) => insidePolygon(point, polygon) || polygon.some((a, i) => onSegment(point, a, polygon[(i + 1) % polygon.length]))).length > 1;
}

function followsGapBoundary(edge: { a: Vec2; b: Vec2 }, point: Vec2, polygons: readonly Vec2[][]): boolean {
  const direction: Vec2 = [edge.b[0] - edge.a[0], edge.b[1] - edge.a[1]];
  return polygons.some((polygon) => polygon.some((a, i) => {
    const b = polygon[(i + 1) % polygon.length];
    const side: Vec2 = [b[0] - a[0], b[1] - a[1]];
    return onSegment(point, a, b) && Math.abs(cross(direction, side)) < 1e-7;
  }));
}

/** Cross sections of the joined wall footprints along the true aperture boundary. */
function wallUnionSections(walls: readonly Wall[], host: Wall, along: number): [Vec2, Vec2][] {
  const length = Math.hypot(host.b[0] - host.a[0], host.b[1] - host.a[1]);
  if (length < 1e-9) return [];
  const axis: Vec2 = [(host.b[0] - host.a[0]) / length, (host.b[1] - host.a[1]) / length];
  const normal: Vec2 = [-axis[1], axis[0]];
  const sections: [number, number][] = [];
  for (const wall of walls) {
    const crossings: number[] = [];
    for (let i = 0; i < wall.footprint.length; i++) {
      const a = wall.footprint[i];
      const b = wall.footprint[(i + 1) % wall.footprint.length];
      const sa = (a[0] - host.a[0]) * axis[0] + (a[1] - host.a[1]) * axis[1];
      const sb = (b[0] - host.a[0]) * axis[0] + (b[1] - host.a[1]) * axis[1];
      const na = (a[0] - host.a[0]) * normal[0] + (a[1] - host.a[1]) * normal[1];
      const nb = (b[0] - host.a[0]) * normal[0] + (b[1] - host.a[1]) * normal[1];
      if (Math.abs(sb - sa) < 1e-9) {
        if (Math.abs(along - sa) < 1e-7) crossings.push(na, nb);
      } else {
        const t = (along - sa) / (sb - sa);
        if (t >= -1e-7 && t <= 1 + 1e-7) crossings.push(na + Math.max(0, Math.min(1, t)) * (nb - na));
      }
    }
    crossings.sort((a, b) => a - b);
    const unique = crossings.filter((value, i) => i === 0 || Math.abs(value - crossings[i - 1]) > 1e-7);
    for (let i = 0; i + 1 < unique.length; i += 2) sections.push([unique[i], unique[i + 1]]);
  }
  sections.sort((a, b) => a[0] - b[0]);
  const joined = sections.reduce<[number, number][]>((out, section) => {
    const last = out[out.length - 1];
    if (last && section[0] <= last[1] + 1e-6) last[1] = Math.max(last[1], section[1]);
    else out.push([...section]);
    return out;
  }, []);
  const point = (n: number): Vec2 => [host.a[0] + axis[0] * along + normal[0] * n, host.a[1] + axis[1] * along + normal[1] * n];
  return joined.filter(([a, b]) => b - a > 1e-7).map(([a, b]) => [point(a), point(b)]);
}

/** The same plan-view masking polygon used by openingsLayer, including its fallback when no wall is generated. */
function openingGapPolygon(opening: Opening, host: { room: Room; edge: number }, gap: [number, number]): Vec2[] {
  const p0 = pointOnRoomEdge(host.room, host.edge, opening.offset - opening.width / 2);
  const p1 = pointOnRoomEdge(host.room, host.edge, opening.offset + opening.width / 2);
  const length = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
  const axis: Vec2 = length > 1e-9 ? [(p1[0] - p0[0]) / length, (p1[1] - p0[1]) / length] : [1, 0];
  const direction = signedArea(host.room.points) >= 0 ? 1 : -1;
  const inward: Vec2 = [-axis[1] * direction, axis[0] * direction];
  const offset = (point: Vec2, amount: number): Vec2 => [point[0] + inward[0] * amount, point[1] + inward[1] * amount];
  return [offset(p0, gap[0] + 0.01), offset(p1, gap[0] + 0.01), offset(p1, -gap[1] - 0.01), offset(p0, -gap[1] - 0.01)];
}

/** Split a candidate jamb where unrelated wall footprints hide it. */
function visibleJambParts(
  edge: NonNullable<SnapOptions["wallEdges"]>[number],
  occluders: readonly { wallId: string; footprint: readonly Vec2[] }[],
  allowed: ReadonlySet<string>,
): NonNullable<SnapOptions["wallEdges"]> {
  const vector: Vec2 = [edge.b[0] - edge.a[0], edge.b[1] - edge.a[1]];
  const cuts = [0, 1];
  for (const area of occluders) {
    if (allowed.has(area.wallId)) continue;
    for (let i = 0; i < area.footprint.length; i++) {
      const c = area.footprint[i];
      const d = area.footprint[(i + 1) % area.footprint.length];
      const side: Vec2 = [d[0] - c[0], d[1] - c[1]];
      const offset: Vec2 = [c[0] - edge.a[0], c[1] - edge.a[1]];
      const denominator = cross(vector, side);
      if (Math.abs(denominator) < 1e-9) continue;
      const t = cross(offset, side) / denominator;
      const u = cross(offset, vector) / denominator;
      if (t >= 0 && t <= 1 && u >= 0 && u <= 1) cuts.push(t);
    }
  }
  cuts.sort((a, b) => a - b);
  const unique = cuts.filter((t, i) => i === 0 || Math.abs(t - cuts[i - 1]) > 1e-7);
  const parts: NonNullable<SnapOptions["wallEdges"]>[number][] = [];
  for (let i = 0; i + 1 < unique.length; i++) {
    const [from, to] = [unique[i], unique[i + 1]];
    if (to - from < 1e-7) continue;
    const mid: Vec2 = [edge.a[0] + vector[0] * (from + to) / 2, edge.a[1] + vector[1] * (from + to) / 2];
    if (occluders.some((area) => !allowed.has(area.wallId) && pointInPolygon(mid, area.footprint))) continue;
    parts.push({ wallId: edge.wallId, a: [edge.a[0] + vector[0] * from, edge.a[1] + vector[1] * from], b: [edge.a[0] + vector[0] * to, edge.a[1] + vector[1] * to] });
  }
  return parts;
}

/** Cut intervals and actual aperture boundaries are kept separate so short covered walls do not invent jambs. */
export function freeWallOpeningGeometry(
  rooms: readonly Room[],
  freeWalls: readonly FreeWall[],
  walls: readonly Wall[],
  openings: readonly Opening[],
): FreeWallOpeningGeometry {
  const spans = new Map<string, [number, number][]>();
  const jambEdges: NonNullable<SnapOptions["wallEdges"]>[number][] = [];
  const gapPolygons: Vec2[][] = [];
  for (const opening of openings) {
    if (!Number.isFinite(opening.width) || opening.width <= 0) continue;
    const host = openingHost(opening, rooms, freeWalls);
    if (!host) continue;
    const hit = locateOpening(walls, opening, host);
    if (!hit) {
      gapPolygons.push(openingGapPolygon(opening, host, [0.06, 0.06]));
      continue;
    }
    const from = hit.s - opening.width / 2;
    const to = hit.s + opening.width / 2;
    const across = wallsAcross(walls, hit.wall, from, to);
    const gap: [number, number] = [0.06, 0.06];
    const roomLeft = hit.wall.free || hit.wall.roomLeft === host.room.id;
    gap[0] = roomLeft ? hit.wall.left : hit.wall.right;
    gap[1] = roomLeft ? hit.wall.right : hit.wall.left;
    for (const { band } of across) {
      const [roomSide, farSide] = roomLeft ? [band[1], -band[0]] : [-band[0], band[1]];
      gap[0] = Math.max(gap[0], roomSide);
      gap[1] = Math.max(gap[1], farSide);
    }
    gapPolygons.push(openingGapPolygon(opening, host, gap));
    const affectedWalls = [hit.wall, ...across.map((part) => part.wall)];
    const affected = [
      ...(hit.wall.free ? [{ wall: hit.wall, s0: from, s1: to }] : []),
      ...across.filter((part) => !!part.wall.free),
    ];
    for (const part of affected) {
      const id = part.wall.free!;
      const list = spans.get(id) ?? [];
      list.push([part.s0, part.s1]);
      spans.set(id, list);

      const partLength = Math.hypot(part.wall.b[0] - part.wall.a[0], part.wall.b[1] - part.wall.a[1]);
      if (partLength < 1e-9) continue;
      const partAxis: Vec2 = [(part.wall.b[0] - part.wall.a[0]) / partLength, (part.wall.b[1] - part.wall.a[1]) / partLength];
      for (const boundary of [from, to]) {
        const world: Vec2 = [hit.wall.a[0] + (hit.wall.b[0] - hit.wall.a[0]) / Math.hypot(hit.wall.b[0] - hit.wall.a[0], hit.wall.b[1] - hit.wall.a[1]) * boundary,
          hit.wall.a[1] + (hit.wall.b[1] - hit.wall.a[1]) / Math.hypot(hit.wall.b[0] - hit.wall.a[0], hit.wall.b[1] - hit.wall.a[1]) * boundary];
        const local = (world[0] - part.wall.a[0]) * partAxis[0] + (world[1] - part.wall.a[1]) * partAxis[1];
        // A mask boundary that lands exactly on a free-wall endpoint does not create a new jamb.
        // Its cap is already represented by the rendered wall outline (if any remains visible).
        if (local <= 1e-7 || local >= partLength - 1e-7) continue;
        const allowed = new Set(affectedWalls.map((wall) => wall.free ?? wall.id));
        for (const [a, b] of wallUnionSections(affectedWalls, hit.wall, boundary)) {
          jambEdges.push(...visibleJambParts({ wallId: id, a, b }, walls.map((wall) => ({ wallId: wall.free ?? wall.id, footprint: wall.footprint })), allowed));
        }
      }
    }
  }
  const mergedSpans = new Map<string, [number, number][]>();
  for (const [id, ranges] of spans) {
    const sorted = ranges.map(([a, b]) => [Math.min(a, b), Math.max(a, b)] as [number, number]).sort((a, b) => a[0] - b[0]);
    mergedSpans.set(id, sorted.reduce<[number, number][]>((out, range) => {
      const last = out[out.length - 1];
      if (last && range[0] <= last[1] + 1e-7) last[1] = Math.max(last[1], range[1]);
      else out.push([...range]);
      return out;
    }, []));
  }
  const wallsById = new Map(freeWalls.map((wall) => [wall.id, wall]));
  const uniqueJambs = jambEdges.filter((edge, index) => {
    if (jambEdges.findIndex((other) => other.wallId === edge.wallId && distance(other.a, edge.a) < 1e-7 && distance(other.b, edge.b) < 1e-7) !== index) return false;
    const wall = wallsById.get(edge.wallId);
    const length = wall ? Math.hypot(wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]) : 0;
    if (!wall || length < 1e-9) return true;
    const axis: Vec2 = [(wall.b[0] - wall.a[0]) / length, (wall.b[1] - wall.a[1]) / length];
    const along = ((edge.a[0] + edge.b[0]) / 2 - wall.a[0]) * axis[0] + ((edge.a[1] + edge.b[1]) / 2 - wall.a[1]) * axis[1];
    if (along <= 1e-7 || along >= length - 1e-7) return false;
    return !(mergedSpans.get(edge.wallId) ?? []).some(([a, b]) => along > a + 1e-7 && along < b - 1e-7);
  });
  return { spans: mergedSpans, jambEdges: uniqueJambs, gapPolygons, wallAreas: walls.map((wall) => ({ wallId: wall.free ?? wall.id, footprint: wall.footprint })) };
}

/** Remove every wall contour covered by the same opening polygon that the editor draws above it. */
function excludeGapPolygons(edges: readonly NonNullable<SnapOptions["wallEdges"]>[number][], polygons: readonly Vec2[][], wallAreas: FreeWallOpeningGeometry["wallAreas"] = []): NonNullable<SnapOptions["wallEdges"]> {
  if (!polygons.length) return [...edges];
  const visibleEdges = edges.flatMap((edge) => {
    const vector: Vec2 = [edge.b[0] - edge.a[0], edge.b[1] - edge.a[1]];
    const cuts = [0, 1];
    for (const polygon of polygons) for (let i = 0; i < polygon.length; i++) {
      const a = polygon[i];
      const b = polygon[(i + 1) % polygon.length];
      const side: Vec2 = [b[0] - a[0], b[1] - a[1]];
      const offset: Vec2 = [a[0] - edge.a[0], a[1] - edge.a[1]];
      const denominator = cross(vector, side);
      if (Math.abs(denominator) < 1e-9) continue;
      const t = cross(offset, side) / denominator;
      const u = cross(offset, vector) / denominator;
      if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
        cuts.push(t);
      }
    }
    cuts.sort((a, b) => a - b);
    const unique = cuts.filter((t, i) => i === 0 || Math.abs(t - cuts[i - 1]) > 1e-7);
    const pointAt = (t: number): Vec2 => [edge.a[0] + vector[0] * t, edge.a[1] + vector[1] * t];
    const hidden = (point: Vec2) => coveredByGap(point, polygons);
    const visible: NonNullable<SnapOptions["wallEdges"]>[number][] = [];
    for (let i = 0; i + 1 < unique.length; i++) {
      const [from, to] = [unique[i], unique[i + 1]];
      if (to - from < 1e-7 || hidden(pointAt((from + to) / 2))) continue;
      visible.push({ wallId: edge.wallId, a: pointAt(from), b: pointAt(to) });
    }
    return visible;
  });
  // Clip each rendered mask boundary against the wall union and other masks. This handles
  // contour corners, overlaps and shared edges without inventing internal jambs.
  const maskEdges: NonNullable<SnapOptions["wallEdges"]>[number][] = [];
  for (const [polygonIndex, polygon] of polygons.entries()) for (let sideIndex = 0; sideIndex < polygon.length; sideIndex++) {
    const a = polygon[sideIndex];
    const b = polygon[(sideIndex + 1) % polygon.length];
    const vector: Vec2 = [b[0] - a[0], b[1] - a[1]];
    const cuts = [0, 1];
    const addCuts = (boundary: readonly Vec2[]) => { for (let i = 0; i < boundary.length; i++) {
      const c = boundary[i];
      const d = boundary[(i + 1) % boundary.length];
      const side: Vec2 = [d[0] - c[0], d[1] - c[1]];
      const offset: Vec2 = [c[0] - a[0], c[1] - a[1]];
      const denominator = cross(vector, side);
      if (Math.abs(denominator) < 1e-9) continue;
      const t = cross(offset, side) / denominator;
      const u = cross(offset, vector) / denominator;
      if (t >= 0 && t <= 1 && u >= 0 && u <= 1) cuts.push(t);
    } };
    for (const area of wallAreas) addCuts(area.footprint);
    for (const [otherIndex, other] of polygons.entries()) if (otherIndex !== polygonIndex) addCuts(other);
    cuts.sort((x, y) => x - y);
    const unique = cuts.filter((t, i) => i === 0 || Math.abs(t - cuts[i - 1]) > 1e-7);
    for (let i = 0; i + 1 < unique.length; i++) {
      const [from, to] = [unique[i], unique[i + 1]];
      if (to - from < 1e-7) continue;
      const mid: Vec2 = [a[0] + vector[0] * (from + to) / 2, a[1] + vector[1] * (from + to) / 2];
      if (polygons.some((other, index) => index !== polygonIndex && coveredByGap(mid, [other]))) continue;
      const area = wallAreas.find((candidate) => insidePolygon(mid, candidate.footprint));
      if (area) maskEdges.push({ wallId: area.wallId, a: [a[0] + vector[0] * from, a[1] + vector[1] * from], b: [a[0] + vector[0] * to, a[1] + vector[1] * to] });
    }
  }
  return [...visibleEdges, ...maskEdges];
}

/** Remove the rendered free-wall faces across openings, including adjacent walls cut by a room-wall opening. */
export function excludeOpeningEdges(
  edges: readonly NonNullable<SnapOptions["wallEdges"]>[number][],
  _freeWalls: readonly FreeWall[],
  geometry: FreeWallOpeningGeometry,
): NonNullable<SnapOptions["wallEdges"]> {
  // The rendered polygon, not an axis interval, decides which contour remains visible.
  // A parallel wall may sit outside the mask while sharing its along-wall interval.
  return [...excludeGapPolygons(edges, geometry.gapPolygons, geometry.wallAreas), ...geometry.jambEdges];
}

/** Whether a point on a free wall's axis falls inside one of its rendered opening gaps. */
export function insideFreeWallOpening(point: Vec2, wall: FreeWall, geometry: FreeWallOpeningGeometry): boolean {
  const length = Math.hypot(wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]);
  if (length < 1e-9) return false;
  const axis: Vec2 = [(wall.b[0] - wall.a[0]) / length, (wall.b[1] - wall.a[1]) / length];
  const along = (point[0] - wall.a[0]) * axis[0] + (point[1] - wall.a[1]) * axis[1];
  return (geometry.spans.get(wall.id) ?? []).some(([a, b]) => along > Math.min(a, b) + 1e-7 && along < Math.max(a, b) - 1e-7) ||
    geometry.gapPolygons.some((polygon) => insidePolygon(point, polygon));
}

export interface Snapped {
  point: Vec2;
  guides: Guides;
}

const distance = (a: Vec2, b: Vec2) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** The nearest corner of the other rooms within reach, if any. */
function nearestCorner(corners: readonly Vec2[], p: Vec2, reach: number): { point: Vec2; distance: number } | null {
  let best: { point: Vec2; distance: number } | null = null;
  let bestDistance = reach;
  for (const corner of corners) {
    const d = distance(corner, p);
    if (d < bestDistance) [best, bestDistance] = [{ point: corner, distance: d }, d];
  }
  return best;
}

/** The point on a wall of another room that is nearest to p, within reach. Walls along an axis are held to the grid. */
function nearestOnWall(rooms: readonly Room[], p: Vec2, o: SnapOptions): { point: Vec2; distance: number } | null {
  let best: { point: Vec2; distance: number } | null = null;
  let bestDistance = o.reach;
  const consider = (a: Vec2, b: Vec2, alignAxisToGrid: boolean) => {
    const [dx, dz] = [b[0] - a[0], b[1] - a[1]];
    const squared = dx * dx + dz * dz;
    if (squared < 1e-9) return;
    const along = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / squared;
    if (along <= 0 || along >= 1) return;
    const foot: Vec2 = [a[0] + along * dx, a[1] + along * dz];
    const d = distance(foot, p);
    const within = (v: number, lo: number, hi: number) => Math.min(Math.max(v, Math.min(lo, hi)), Math.max(lo, hi));
    if (alignAxisToGrid && Math.abs(dz) < 1e-9) foot[0] = within(Math.round(foot[0] / o.grid) * o.grid, a[0], b[0]);
    if (alignAxisToGrid && Math.abs(dx) < 1e-9) foot[1] = within(Math.round(foot[1] / o.grid) * o.grid, a[1], b[1]);
    if (coveredByGap(foot, o.wallGapPolygons ?? [])) return;
    if (d < bestDistance) [best, bestDistance] = [{ point: foot, distance: d }, d];
  };
  for (const room of rooms) {
    if (o.skip && room.id === o.skip.roomId) continue;
    room.points.forEach((a, i) => {
      const b = room.points[(i + 1) % room.points.length];
      consider(a, b, true);
    });
  }
  return best;
}

/** The closest point on a rendered free-wall edge, including its endpoint corners. */
function nearestOnSegments(p: Vec2, segments: NonNullable<SnapOptions["wallEdges"]>, reach: number, excluded: readonly Vec2[][] = []): { point: Vec2; distance: number; wallId: string; segment: NonNullable<SnapOptions["wallEdges"]>[number] } | null {
  let best: { point: Vec2; distance: number; wallId: string; segment: NonNullable<SnapOptions["wallEdges"]>[number] } | null = null;
  let bestDistance = reach;
  for (const segment of segments) {
    const { wallId, a, b } = segment;
    const [dx, dz] = [b[0] - a[0], b[1] - a[1]];
    const squared = dx * dx + dz * dz;
    if (squared < 1e-9) continue;
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / squared));
    const point: Vec2 = [a[0] + t * dx, a[1] + t * dz];
    if (coveredByMultipleGaps(point, excluded) || (coveredByGap(point, excluded) && !followsGapBoundary(segment, point, excluded))) continue;
    const d = distance(point, p);
    if (d < bestDistance) [best, bestDistance] = [{ point, distance: d, wallId, segment }, d];
  }
  return best;
}

/** A crossing that lies on both finite segments, including a free wall meeting a room or another free wall. */
function segmentCrossing(a: Vec2, b: Vec2, c: Vec2, d: Vec2): Vec2 | null {
  const [rx, rz, sx, sz] = [b[0] - a[0], b[1] - a[1], d[0] - c[0], d[1] - c[1]];
  const den = rx * sz - rz * sx;
  if (Math.abs(den) < 1e-9) return null;
  const qx = c[0] - a[0];
  const qz = c[1] - a[1];
  const t = (qx * sz - qz * sx) / den;
  const u = (qx * rz - qz * rx) / den;
  const epsilon = 1e-7;
  if (t < -epsilon || t > 1 + epsilon || u < -epsilon || u > 1 + epsilon) return null;
  const along = Math.max(0, Math.min(1, t));
  return [a[0] + along * rx, a[1] + along * rz];
}

/** A segment whose bounding box is farther than reach cannot cross within the pointer's snap radius. */
function boundsNear(a: Vec2, b: Vec2, p: Vec2, reach: number): boolean {
  const dx = Math.max(Math.min(a[0], b[0]) - p[0], p[0] - Math.max(a[0], b[0]), 0);
  const dz = Math.max(Math.min(a[1], b[1]) - p[1], p[1] - Math.max(a[1], b[1]), 0);
  return dx <= reach && dz <= reach;
}

function freeWallCrossings(p: Vec2, o: SnapOptions): { point: Vec2; wallIds: string[]; segments: NonNullable<SnapOptions["wallEdges"]>[number][] }[] {
  if (!o.wallEdges?.length || !o.walls?.length) return [];
  const wallEdges = o.wallEdges.filter((edge) => boundsNear(edge.a, edge.b, p, o.reach));
  if (!wallEdges.length) return [];
  const roomEdges = o.wallAreaEdges !== undefined
    ? o.wallAreaEdges.map(({ wallId, a, b }) => [wallId, a, b] as const)
      .filter(([, a, b]) => boundsNear(a, b, p, o.reach))
    : o.wallAreas?.length
    ? o.wallAreas.filter((area) => !area.free)
      .flatMap((area) => area.footprint.map((a, i) => [area.wallId, a, area.footprint[(i + 1) % area.footprint.length]] as const))
      .filter(([, a, b]) => boundsNear(a, b, p, o.reach))
    : o.rooms.flatMap((room) => room.points.map((a, i) => ["", a, room.points[(i + 1) % room.points.length]] as const))
      .filter(([, a, b]) => boundsNear(a, b, p, o.reach));
  const crossings: { point: Vec2; wallIds: string[]; segments: NonNullable<SnapOptions["wallEdges"]>[number][] }[] = [];
  wallEdges.forEach((edge, i) => {
    for (const [roomId, roomA, roomB] of roomEdges) {
      if (roomId && roomId === edge.wallId) continue;
      const point = segmentCrossing(edge.a, edge.b, roomA, roomB);
      if (point && !coveredByMultipleGaps(point, o.wallGapPolygons ?? []) && (!coveredByGap(point, o.wallGapPolygons ?? []) || followsGapBoundary(edge, point, o.wallGapPolygons ?? []))) crossings.push({ point, wallIds: [edge.wallId], segments: [edge] });
    }
    for (const other of wallEdges.slice(i + 1)) {
      const point = segmentCrossing(edge.a, edge.b, other.a, other.b);
      // A wall cap meets its own long faces. Give these corners a smaller magnet
      // radius, so the middle of a short cap remains directly measurable.
      if (edge.wallId === other.wallId && point) {
        const cornerDistance = distance(point, p);
        const face = nearestOnSegments(p, [edge, other], o.reach);
        if (cornerDistance >= o.reach / 2 || coveredByGap(point, o.wallGapPolygons ?? []) ||
          (face && face.distance < cornerDistance / 4)) continue;
      }
      if (point && !coveredByMultipleGaps(point, o.wallGapPolygons ?? []) && (!coveredByGap(point, o.wallGapPolygons ?? []) || followsGapBoundary(edge, point, o.wallGapPolygons ?? []) || followsGapBoundary(other, point, o.wallGapPolygons ?? []))) crossings.push({ point, wallIds: [edge.wallId, other.wallId], segments: [edge, other] });
    }
  });
  return crossings;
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
  const ruler = o.wallEdges !== undefined;
  const insideOpening = (o.wallGapPolygons ?? []).some((polygon) => insidePolygon(p, polygon));
  const visibleWallIds = new Set((o.wallEdges ?? []).map((edge) => edge.wallId));
  const intersection = (insideOpening ? [] : freeWallCrossings(p, o)).reduce<{ point: Vec2; distance: number; wallIds: string[]; segments: NonNullable<SnapOptions["wallEdges"]>[number][] } | null>((best, crossing) => {
    const d = distance(crossing.point, p);
    return d < o.reach && (!best || d < best.distance) ? { ...crossing, distance: d } : best;
  }, null);
  const corners = [
    ...o.rooms.flatMap((room) => room.points.filter((_, i) => !(o.skip && room.id === o.skip.roomId && (o.skip.index === undefined || o.skip.index === i)))),
    ...(!ruler ? (o.walls ?? []).flatMap((w) => [w.a, w.b].filter((_, i) => !(o.skipWall && w.id === o.skipWall.id && o.skipWall.end === (i ? "b" : "a")))) : []),
  ].filter((corner) => !coveredByGap(corner, o.wallGapPolygons ?? []));
  const insideWall = o.wallAreas?.some((area) => pointInPolygon(p, area.footprint)) ?? false;
  const visibleEndpoints = (insideWall ? [] : o.visibleWallEndpoints ?? (o.walls ?? []).flatMap((wall) => {
    if (!visibleWallIds.has(wall.id)) return [];
    return [wall.a, wall.b].filter((endpoint) => !(o.wallAreas ?? []).some((area) => area.wallId !== wall.id && pointInPolygon(endpoint, area.footprint)));
  })).filter((endpoint) => !coveredByGap(endpoint, o.wallGapPolygons ?? []));
  const alignCorners = ruler
    ? [...corners, ...visibleEndpoints]
    : corners;
  const corner = nearestCorner(corners, p, o.reach);
  const visibleEdge = nearestOnSegments(p, insideOpening ? o.wallJambEdges ?? [] : o.wallEdges ?? [], o.reach, o.wallGapPolygons ?? []);
  const wall = nearestOnWall(o.rooms, p, o);
  if (o.wallEdges?.length && (intersection || visibleEdge)) {
    // Keep room-corner priority, but an exact room-wall hit uses its raw distance
    // before grid rounding. A true crossing beats projection onto one free-wall face.
    const roomTarget = corner && corner.distance < 1e-9 ? corner : wall && wall.distance < 1e-9 ? wall : corner ?? wall;
    const exactRoomCorner = !!corner && corner.distance < 1e-9;
    const unrelatedEdgeIsCloser = !!visibleEdge && !!intersection && !intersection.segments.includes(visibleEdge.segment) && visibleEdge.distance < intersection.distance;
    const roomCrossingPriority = intersection?.wallIds.length === 1 && !!visibleEdge && intersection.segments.includes(visibleEdge.segment) &&
      !!wall && wall.distance > 1e-9 && (!corner || intersection.distance < corner.distance);
    const intersectionWins = !exactRoomCorner && (roomCrossingPriority || (intersection && (!roomTarget || intersection.distance <= roomTarget.distance) && !unrelatedEdgeIsCloser));
    const edgeWins = !exactRoomCorner && !!visibleEdge && (!roomTarget || visibleEdge.distance < roomTarget.distance || (visibleEdge.distance < 1e-9 && roomTarget.distance < 1e-9));
    const best = intersectionWins
      ? intersection
      : edgeWins ? visibleEdge : roomTarget;
    if (best) {
      const point: Vec2 = [thousandths(best.point[0]), thousandths(best.point[1])];
      return { point, guides: { point } };
    }
  }
  if (corner) return { point: [corner.point[0], corner.point[1]], guides: { point: corner.point } };
  if (wall) return { point: [thousandths(wall.point[0]), thousandths(wall.point[1])], guides: { point: wall.point } };
  const runOn = o.extend ? onRunOn(alignCorners, p, o) : null;
  if (runOn && !coveredByGap(runOn.point, o.wallGapPolygons ?? [])) return runOn;
  return gridOrAligned(alignCorners, p, o);
}
