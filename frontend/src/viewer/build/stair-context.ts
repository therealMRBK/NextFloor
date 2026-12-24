// Stairs on an adjacent floor can be seen through a room's stair opening even
// when that adjacent floor is not part of a room-only view.
import { holePartInRoom, isConvex } from "../../geometry/holes.ts";
import { furnitureFootprint, type Floor, type Furniture, type Room, type Vec2 } from "../../model.ts";
import { mountBase } from "../../packs.ts";
import { pushFurniture } from "../furniture.ts";
import { GeoBuffer, LineBuffer, triangulate } from "../geo.ts";

type Vertex = { p: number[]; c: number[]; fold: number; tile: number[] };
type EdgeVertex = { p: number[]; c: number[]; fold: number };
const EPS = 1e-8;
const side = (a: Vec2, b: Vec2, p: number[]) =>
  (b[0] - a[0]) * (p[2] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
const area = (ring: Vec2[]) => ring.reduce((s, p, i) => {
  const q = ring[(i + 1) % ring.length];
  return s + p[0] * q[1] - q[0] * p[1];
}, 0);
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
const interpolate = <T extends EdgeVertex>(a: T, b: T, t: number): T =>
  ({ ...a, p: mix(a.p, b.p, t), c: mix(a.c, b.c, t) });

/** Split a room into convex pieces so concave outlines are clipped correctly. */
function clipsFor(room: Room): Vec2[][] {
  const ring = room.points;
  const pieces = isConvex(ring) ? [ring] : triangulate(ring).map((t) => t.map((i) => ring[i]));
  return pieces.map((p) => area(p) < 0 ? [...p].reverse() : p);
}

function clipPolygon(vertices: Vertex[], ring: Vec2[]): Vertex[] {
  let out = vertices;
  for (let i = 0; i < ring.length && out.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], input = out;
    out = [];
    for (let j = 0; j < input.length; j++) {
      const p = input[j], q = input[(j + 1) % input.length];
      const sp = side(a, b, p.p), sq = side(a, b, q.p);
      if (sp >= -EPS) out.push(p);
      if ((sp >= -EPS) !== (sq >= -EPS)) out.push(interpolate(p, q, sp / (sp - sq)));
    }
  }
  return out;
}

function clipLine(p: EdgeVertex, q: EdgeVertex, ring: Vec2[]): [EdgeVertex, EdgeVertex] | null {
  let lo = 0, hi = 1;
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    const sp = side(a, b, p.p), sq = side(a, b, q.p);
    if (sp < -EPS && sq < -EPS) return null;
    if (sp < -EPS) lo = Math.max(lo, sp / (sp - sq));
    if (sq < -EPS) hi = Math.min(hi, sp / (sp - sq));
  }
  return hi - lo > EPS ? [interpolate(p, q, lo), interpolate(p, q, hi)] : null;
}

/** Draw the portions of an adjacent stair that fall within the selected rooms. */
function appendClipped(dst: GeoBuffer, lines: LineBuffer, src: GeoBuffer, edges: LineBuffer, clips: Vec2[][]): void {
  for (const ring of clips) {
    for (let t = 0; t < src.count; t++) {
      const vertices: Vertex[] = [0, 1, 2].map((k) => {
        const v = t * 3 + k;
        return { p: src.p.slice(v * 3, v * 3 + 3), c: src.c.slice(v * 3, v * 3 + 3),
          fold: src.f[v], tile: src.tile?.slice(v * 2, v * 2 + 2) ?? [0, 1] };
      });
      const poly = clipPolygon(vertices, ring);
      for (let k = 1; k + 1 < poly.length; k++) for (const v of [poly[0], poly[k], poly[k + 1]]) {
        dst.p.push(...v.p); dst.c.push(...v.c); dst.f.push(v.fold); dst.tile?.push(...v.tile);
      }
    }
    for (let i = 0; i < edges.p.length / 6; i++) {
      const vertex = (k: number): EdgeVertex => ({ p: edges.p.slice(i * 6 + k * 3, i * 6 + k * 3 + 3),
        c: edges.c.slice(i * 6 + k * 3, i * 6 + k * 3 + 3), fold: edges.f[i * 2 + k] });
      const clipped = clipLine(vertex(0), vertex(1), ring);
      if (clipped) for (const v of clipped) { lines.p.push(...v.p); lines.c.push(...v.c); lines.f.push(v.fold); }
    }
  }
}

export type ConnectedStair = { floor: Floor; piece: Furniture; clipRooms?: Room[] };

/** Find stairs connecting to this floor, using the same reach rule as stairHoles. */
export function connectedStairs(floors: readonly Floor[], floor: Floor, rooms: Room[]): ConnectedStair[] {
  const below = floors.filter((f) => f.elevation < floor.elevation).sort((a, b) => b.elevation - a.elevation)[0];
  const above = floors.filter((f) => f.elevation > floor.elevation).sort((a, b) => a.elevation - b.elevation)[0];
  const result: ConnectedStair[] = [];
  for (const other of [below, above]) {
    if (!other) continue;
    const gap = Math.abs(other.elevation - floor.elevation);
    for (const piece of other.furniture) {
      if (piece.type !== "stairs" || piece.h < gap - 0.3 || !!piece.stair?.down !== (other === above)) continue;
      if (rooms.some((r) => r.points.length >= 3 && holePartInRoom(furnitureFootprint(piece), r.points))) result.push({ floor: other, piece });
    }
  }
  return result;
}

export function appendConnectedStair(buf: GeoBuffer, lines: LineBuffer, stair: ConnectedStair, floor: Floor, rooms: Room[]): void {
  const clips = rooms.filter((r) => r.points.length >= 3 && holePartInRoom(furnitureFootprint(stair.piece), r.points)).flatMap(clipsFor);
  if (!clips.length) return;
  const shape = new GeoBuffer(false, true), edges = new LineBuffer();
  const base = mountBase(stair.floor, stair.piece) + stair.floor.elevation - floor.elevation;
  pushFurniture(shape, edges, new GeoBuffer(), stair.piece, base);
  appendClipped(buf, lines, shape, edges, clips);
}
