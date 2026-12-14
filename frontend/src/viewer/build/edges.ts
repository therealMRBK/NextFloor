// The edge lines of the walls and openings: base line, cut line, top line (following a roof), corner verticals, and the
// jambs, sills and lintels of openings on both wall faces.

import type { Wall } from "../../geometry/walls.ts";
import type { Floor, Vec2 } from "../../model.ts";
import { ALWAYS, CUT_OFFSET, EDGE_BASE, EDGE_CUT, EDGE_SOFT, EDGE_TOP, LOWER_OFFSET, type LineBuffer } from "../geo.ts";
import type { Outline } from "./outline.ts";
import { subtractSpans } from "./outline.ts";
import { alongWall, glassJoins, joinPositions, spanEnds } from "./glass-joins.ts";
import { wallBottomAt, wallTops, type roofLimits } from "./placement.ts";
import type { Span } from "./types.ts";

/** A 2 cm grid, so an outline corner and a glass join meet at the same key despite rounding. */
const pointKey = (p: readonly [number, number]) => `${Math.round(p[0] * 50)},${Math.round(p[1] * 50)}`;

/**
 * Jambs, sill and lintel edges of an opening on both wall faces, split at the cut height. A piece that joins
 * another piece of the same pane has no jamb at that end: the glass runs on.
 */
function pushOpeningLines(lines: LineBuffer, sp: Span, cut: number, hideStart = false, hideEnd = false): void {
  const { info } = sp;
  const bucket = info.bucket;
  // along the whole opening (it may reach over the end of a wall, #184), not along the part of it on this wall
  const [s0, s1] = [0, info.width];
  const at = (s: number, n: number, y: number) => [info.start[0] + info.axis[0] * s + info.toRoom[0] * n, y, info.start[1] + info.axis[1] * s + info.toRoom[1] * n];
  const foldAt = (y: number) => (y > cut + 1e-6 ? bucket : ALWAYS);
  // just above the floor the opening stands on (below 0 in a lowered room)
  // a glass wall that follows the roof (#183) ends in the roof line, which the wall's top line already draws
  const [top0, top1] = info.topAt ? [Math.max(info.topAt(0), sp.sill + 0.01), Math.max(info.topAt(info.width), sp.sill + 0.01)] : [sp.top, sp.top];
  const bottom = sp.sill < 0 ? sp.sill + 0.004 : Math.max(sp.sill, 0.004);
  for (const n of [info.faceRoom, -info.faceOut]) {
    if (!hideStart) lines.segSplit(at(s0, n, bottom), at(s0, n, top0), EDGE_SOFT, cut, bucket);
    if (!hideEnd) lines.segSplit(at(s1, n, bottom), at(s1, n, top1), EDGE_SOFT, cut, bucket);
    if (!info.topAt) lines.seg(at(s0, n, sp.top), at(s1, n, sp.top), EDGE_SOFT, foldAt(sp.top));
    if (sp.sill > 0.01) lines.seg(at(s0, n, sp.sill), at(s1, n, sp.sill), EDGE_SOFT, foldAt(sp.sill));
  }
  // edges across the wall thickness (the reveals), and the cut section of the jambs
  for (const [s, hide] of [[s0, hideStart], [s1, hideEnd]] as const) {
    if (hide) continue;
    const topS = s === s0 ? top0 : top1;
    lines.seg(at(s, info.faceRoom, topS), at(s, -info.faceOut, topS), EDGE_SOFT, foldAt(topS));
    if (sp.sill > 0.01) lines.seg(at(s, info.faceRoom, sp.sill), at(s, -info.faceOut, sp.sill), EDGE_SOFT, foldAt(sp.sill));
    if (sp.sill < cut && sp.top > cut) lines.seg(at(s, info.faceRoom, cut), at(s, -info.faceOut, cut), EDGE_CUT, CUT_OFFSET + bucket);
  }
}

export function pushEdgeLines(
  lines: LineBuffer,
  floor: Floor,
  outline: Outline,
  wallBucket: Map<Wall, number>,
  spans: Map<Wall, Span[]>,
  limits: ReturnType<typeof roofLimits>,
  hasRoof: boolean,
): void {
  const cut = Math.min(floor.cut_height, floor.height);
  const spansOf = (wall: Wall, keep: (sp: Span) => boolean) => (spans.get(wall) ?? []).filter(keep);
  for (const edge of outline.edges) {
    const bucket = wallBucket.get(edge.wall)!;
    const hangAt = wallBottomAt(edge.wall);
    if (hangAt) {
      // a hanging wall (#114): its base line is the bottom edge in the air, and the cut line only where it reaches below the cut
      const [p, q] = [edge.a, edge.b];
      const [yp, yq] = [hangAt(p[0], p[1]), hangAt(q[0], q[1])];
      lines.seg([p[0], yp, p[1]], [q[0], yq, q[1]], EDGE_BASE, Math.max(yp, yq) <= cut + 1e-6 ? LOWER_OFFSET + bucket : bucket);
      if (Math.max(yp, yq) < cut - 1e-6) lines.seg([p[0], cut, p[1]], [q[0], cut, q[1]], EDGE_CUT, CUT_OFFSET + bucket);
    } else {
      // the base line along the floor: not across doorways
      for (const [p, q] of subtractSpans(edge, spansOf(edge.wall, (sp) => sp.sill <= 0.005))) lines.seg([p[0], 0.004, p[1]], [q[0], 0.004, q[1]], EDGE_BASE);
      // the cut line: not where an opening crosses the cut height
      for (const [p, q] of subtractSpans(edge, spansOf(edge.wall, (sp) => sp.sill < cut && sp.top > cut))) lines.seg([p[0], cut, p[1]], [q[0], cut, q[1]], EDGE_CUT, CUT_OFFSET + bucket);
    }
    // the top line: not where an opening reaches the top; a wall below the cut height keeps its top line; under a roof it follows the slope in short steps
    const tops = wallTops(edge.wall, floor.height, limits);
    const { H, topAt } = tops;
    for (const [p, q] of subtractSpans(edge, spansOf(edge.wall, (sp) => sp.top >= H - 0.021 && !sp.info.topAt))) {
      if (!hasRoof && !tops.varies) {
        lines.seg([p[0], H, p[1]], [q[0], H, q[1]], EDGE_TOP, H <= cut + 1e-6 ? LOWER_OFFSET + bucket : bucket);
        continue;
      }
      const steps = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.3));
      const at = (i: number): Vec2 => [p[0] + ((q[0] - p[0]) * i) / steps, p[1] + ((q[1] - p[1]) * i) / steps];
      for (let i = 0; i < steps; i++) {
        const [a, c] = [at(i), at(i + 1)];
        const [ya, yc] = [topAt(a[0], a[1]), topAt(c[0], c[1])];
        lines.seg([a[0], ya, a[1]], [c[0], yc, c[1]], EDGE_TOP, Math.max(ya, yc) <= cut + 1e-6 ? LOWER_OFFSET + bucket : bucket);
      }
    }
  }
  // where two pieces of one pane meet, the corner is not a jamb (glass-joins.ts is shared with the wall solids)
  const joins = glassJoins(spans.values());
  const insidePane = new Set(joins.points.map(pointKey));
  // internal joins in wall coordinates: a footprint corner off the axis is not a point to compare with
  const joinAt = new Map<Wall, number[]>();
  for (const [wall, list] of spans) joinAt.set(wall, joinPositions(list, joins));
  for (const corner of outline.corners) {
    // a corner inside a continuous pane has no wall vertical running through the glass: the pane runs on
    // over the bend, so the wall only turns behind it
    const s = alongWall(corner.wall, corner.p);
    const list = spans.get(corner.wall) ?? [];
    const inPane = list.some((sp) => !!sp.info.opening.front && s > sp.s0 + 0.05 && s < sp.s1 - 0.05);
    const atJoin = (joinAt.get(corner.wall) ?? []).some((j) => Math.abs(j - s) < 0.06);
    if (inPane || atJoin || insidePane.has(pointKey(corner.p))) continue;
    const height = wallTops(corner.wall, floor.height, limits).topAt(corner.p[0], corner.p[1]);
    // a hanging wall's corner starts at its bottom edge, not on the floor
    const foot = wallBottomAt(corner.wall)?.(corner.p[0], corner.p[1]) ?? 0.004;
    if (height - foot < 0.01) continue;
    lines.segSplit([corner.p[0], foot, corner.p[1]], [corner.p[0], height, corner.p[1]], EDGE_SOFT, Math.max(foot, Math.min(cut, height)), wallBucket.get(corner.wall)!);
  }
  // an opening on several walls (a neighbour's wall in front of it, a wall in line with it) is drawn once
  const drawn = new Set<Span["info"]>();
  for (const list of spans.values()) {
    for (const sp of list) {
      if (drawn.has(sp.info)) continue;
      drawn.add(sp.info);
      const front = sp.info.opening.front;
      const [p0, p1] = spanEnds(sp);
      pushOpeningLines(lines, sp, cut, front ? joins.at(front, p0) : false, front ? joins.at(front, p1) : false);
    }
  }
}
