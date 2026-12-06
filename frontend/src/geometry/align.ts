/**
 * Rooms of a hand-drawn plan whose shared edges are off by a few centimetres (a small offset or a slight kink) get a wall
 * each, grown into the neighbour (#121). This snaps such vertices onto a nearby corner or edge of another room, earlier rooms first.
 */
import type { Vec2 } from "../model.ts";
import type { Wall } from "./walls.ts";

export const ALIGN_TOL = 0.03;
export const ALIGN_EPS = 0.005;

function dist2(a: Vec2, b: Vec2): number {
  const dx = a[0] - b[0],
    dy = a[1] - b[1];
  return dx * dx + dy * dy;
}

function dist(a: Vec2, b: Vec2): number {
  return Math.sqrt(dist2(a, b));
}

function projectPointToSegment(
  p: Vec2,
  a: Vec2,
  b: Vec2,
): { t: number; proj: Vec2; d: number } {
  const abx = b[0] - a[0],
    aby = b[1] - a[1];
  const ab2 = abx * abx + aby * aby;
  if (ab2 === 0) return { t: 0, proj: a, d: dist(p, a) };
  const t = ((p[0] - a[0]) * abx + (p[1] - a[1]) * aby) / ab2;
  const proj: Vec2 = [a[0] + t * abx, a[1] + t * aby];
  return { t, proj, d: dist(p, proj) };
}

function round3(v: Vec2): Vec2 {
  return [Math.round(v[0] * 1000) / 1000, Math.round(v[1] * 1000) / 1000];
}

export function alignRooms(
  rooms: readonly { id: string; points: readonly Vec2[] }[],
  tol = ALIGN_TOL,
): { points: Map<string, Vec2[]>; pairs: [string, string][] } {
  const tol2 = tol * tol;
  const eps = ALIGN_EPS;
  const eps2 = eps * eps;
  const maxPasses = 5;

  const movedRooms = new Map<string, Vec2[]>();
  const pairSet = new Set<string>();
  const pairs: [string, string][] = [];

  let current = rooms.map((r) => ({
    id: r.id,
    points: r.points.map((p) => [...p]) as Vec2[],
  }));

  // first the earlier rooms anchor the later ones; then any room may pull (a shared corner off a later room's edge)
  // a corner between two nearly parallel edges would hop back and forth: each corner moves at most twice
  const moves = new Map<string, number>();
  for (let pass = 0, earlierOnly = true; pass < maxPasses * 2; pass++) {
    let anyMove = false;

    for (let bi = 0; bi < current.length; bi++) {
      const B = current[bi];
      let bMoved = false;

      for (let vi = 0; vi < B.points.length; vi++) {
        const v = B.points[vi];
        if ((moves.get(`${bi}:${vi}`) ?? 0) >= 2) continue;
        let best: { anchor: string; target: Vec2; d: number } | null = null;
        // a nearby corner wins over an edge, so corners meet exactly
        for (let ai = 0; ai < current.length; ai++) {
          if (ai === bi || (earlierOnly && ai > bi)) continue;
          for (const w of current[ai].points) {
            const d2 = dist2(v, w);
            if (d2 > eps2 && d2 <= tol2 && (!best || d2 < best.d * best.d))
              best = { anchor: current[ai].id, target: w, d: Math.sqrt(d2) };
          }
        }
        if (!best)
          for (let ai = 0; ai < current.length; ai++) {
            if (ai === bi || (earlierOnly && ai > bi)) continue;
            const A = current[ai];

            for (let ei = 0; ei < A.points.length; ei++) {
              const a = A.points[ei];
              const b = A.points[(ei + 1) % A.points.length];
              const len = dist(a, b);
              if (len <= 2 * tol) continue;

              const { t, proj, d } = projectPointToSegment(v, a, b);
              const margin = eps / len;
              if (t > margin && t < 1 - margin && d > eps && d <= tol) {
                if (!best || d < best.d)
                  best = { anchor: A.id, target: proj, d };
              }
            }
          }

        if (best) {
          const rounded = round3(best.target);
          if (dist2(v, rounded) > 1e-12) {
            B.points[vi] = rounded;
            moves.set(`${bi}:${vi}`, (moves.get(`${bi}:${vi}`) ?? 0) + 1);
            bMoved = true;
            anyMove = true;
            const key = `${best.anchor},${B.id}`;
            if (!pairSet.has(key)) {
              pairSet.add(key);
              pairs.push([best.anchor, B.id]);
            }
          }
        }
      }

      if (bMoved) {
        movedRooms.set(
          B.id,
          B.points.map((p) => [...p]),
        );
      }
    }

    if (!anyMove) {
      if (!earlierOnly) break;
      earlierOnly = false;
    }
  }

  return { points: movedRooms, pairs };
}

/** Pairs of walls whose bodies lie on top of each other (two rooms a few centimetres apart, each with its own wall), by room ids. */
export function overlappingWalls(walls: readonly Wall[], minOverlap = 0.1): [string, string][] {
  const out: [string, string][] = [];
  for (let i = 0; i < walls.length; i++) {
    for (let j = i + 1; j < walls.length; j++) {
      const [p, q] = [walls[i], walls[j]];
      if (!p.roomLeft || !q.roomLeft || p.roomLeft === q.roomLeft) continue;
      const L = dist(p.a, p.b);
      const Lq = dist(q.a, q.b);
      if (L < minOverlap || Lq < minOverlap) continue;
      const [ux, uz] = [(p.b[0] - p.a[0]) / L, (p.b[1] - p.a[1]) / L];
      const [vx, vz] = [(q.b[0] - q.a[0]) / Lq, (q.b[1] - q.a[1]) / Lq];
      if (Math.abs(ux * vz - uz * vx) > 0.02) continue;
      // along p: how far the two overlap; across p: do their bodies overlap
      const t1 = (q.a[0] - p.a[0]) * ux + (q.a[1] - p.a[1]) * uz;
      const t2 = (q.b[0] - p.a[0]) * ux + (q.b[1] - p.a[1]) * uz;
      if (Math.min(L, Math.max(t1, t2)) - Math.max(0, Math.min(t1, t2)) < minOverlap) continue;
      const s = -(q.a[0] - p.a[0]) * uz + (q.a[1] - p.a[1]) * ux;
      const same = ux * vx + uz * vz > 0;
      const [q0, q1] = same ? [s - q.right, s + q.left] : [s - q.left, s + q.right];
      if (Math.min(p.left, q1) - Math.max(-p.right, q0) > 0.01) out.push([p.roomLeft, q.roomLeft]);
    }
  }
  return out;
}
