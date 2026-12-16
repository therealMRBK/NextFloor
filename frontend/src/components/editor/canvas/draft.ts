// What is being drawn right now: the wall or rectangle being dragged, the outline or chain of lengths being laid out, and the snap
// guides with the point they snap to.

import { nothing, svg, type TemplateResult } from "lit";
import type { Vec2 } from "../../../model.ts";
import type { CanvasContext } from "./context.ts";
import { formatLength } from "../../../units.ts";
import { headingOf } from "../ops/drags.ts";
import { rulerDistance, type RulerMeasurement } from "../ops/ruler.ts";

type Layer = TemplateResult | typeof nothing;

/** The lines that show what the pointer snaps to: a vertical, a horizontal, slanting walls run on (two points each), and the point itself. */
export interface Guides {
  point?: Vec2;
  x?: number;
  z?: number;
  lines?: [Vec2, Vec2][];
}

/** A line through two plan points, drawn far past both (the SVG clips it to the canvas). */
function runOn(ctx: CanvasContext, [a, b]: [Vec2, Vec2]): TemplateResult {
  const k = 1000 / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1);
  const [p, q] = [ctx.toScreen([a[0] - (b[0] - a[0]) * k, a[1] - (b[1] - a[1]) * k]), ctx.toScreen([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k])];
  return svg`<line class="nf-guide" x1=${p[0]} y1=${p[1]} x2=${q[0]} y2=${q[1]} />`;
}

/** A gesture in progress that draws a shape. */
export type Sketch = { kind: "freewall"; start: Vec2; end: Vec2 } | { kind: "rect"; start: Vec2; end: Vec2 };

const metres = (ctx: CanvasContext, v: number) => formatLength(ctx.host.hass, v);
/** A wall's length and its heading (0° right, 90° up), shown while it is drawn (#251). */
const lengthAndAngle = (ctx: CanvasContext, a: Vec2, b: Vec2) => `${metres(ctx, Math.hypot(b[0] - a[0], b[1] - a[1]))} · ${Math.round(headingOf(a, b) * 10) / 10}°`;

export function sketchLayer(ctx: CanvasContext, sketch: Sketch): TemplateResult {
  const [a, b] = [ctx.toScreen(sketch.start), ctx.toScreen(sketch.end)];
  if (sketch.kind === "freewall") {
    return svg`<g pointer-events="none">
      <line class="nf-draft nf-draft-wall" x1=${a[0]} y1=${a[1]} x2=${b[0]} y2=${b[1]} />
      <text class="nf-dim" x=${(a[0] + b[0]) / 2} y=${(a[1] + b[1]) / 2 - 10}>${lengthAndAngle(ctx, sketch.start, sketch.end)}</text>
    </g>`;
  }
  const [width, depth] = [Math.abs(sketch.end[0] - sketch.start[0]), Math.abs(sketch.end[1] - sketch.start[1])];
  return svg`<g pointer-events="none">
    <rect class="nf-draft" x=${Math.min(a[0], b[0])} y=${Math.min(a[1], b[1])} width=${Math.abs(b[0] - a[0])} height=${Math.abs(b[1] - a[1])} />
    <text class="nf-dim" x=${(a[0] + b[0]) / 2} y=${Math.min(a[1], b[1]) - 8}>${metres(ctx, width)} × ${metres(ctx, depth)}</text>
  </g>`;
}

/** The outline being clicked together (free form) or the chain of lengths being measured: points, a line to the cursor, and lengths. */
export function outlineLayer(ctx: CanvasContext, draft: readonly Vec2[], cursor: Vec2 | null, measuring: boolean): TemplateResult {
  const screen = [...draft, ...(cursor ? [cursor] : [])].map((p) => ctx.toScreen(p));
  const closable = draft.length >= 3;
  const lengths = measuring
    ? draft.slice(1).map((p, i) => {
        const [a, b] = [ctx.toScreen(draft[i]), ctx.toScreen(p)];
        return svg`<text class="nf-dim" x=${(a[0] + b[0]) / 2} y=${(a[1] + b[1]) / 2 - 6}>${metres(ctx, Math.hypot(p[0] - draft[i][0], p[1] - draft[i][1]))}</text>`;
      })
    : nothing;
  const last = draft[draft.length - 1];
  const [ls, cs] = last && cursor && !measuring ? [ctx.toScreen(last), ctx.toScreen(cursor)] : [null, null];
  const live = ls && cs ? svg`<text class="nf-dim" x=${(ls[0] + cs[0]) / 2} y=${(ls[1] + cs[1]) / 2 - 10}>${lengthAndAngle(ctx, last, cursor!)}</text>` : nothing;
  const points = draft.map((p, i) => {
    const [x, y] = ctx.toScreen(p);
    const first = i === 0 && closable;
    return svg`<circle class=${first ? "nf-draft-pt nf-draft-first" : "nf-draft-pt"} cx=${x} cy=${y} r=${first ? 9 : 5} />`;
  });
  const [cx, cy] = cursor ? ctx.toScreen(cursor) : [0, 0];
  return svg`<g pointer-events="none">
    ${screen.length > 1 ? svg`<polyline class="nf-draft" points=${screen.map((p) => p.join(",")).join(" ")} />` : nothing}
    ${lengths}${live}${points}
    ${cursor ? svg`<circle class="nf-cursor" cx=${cx} cy=${cy} r="4" />` : nothing}
  </g>`;
}

export function guidesLayer(ctx: CanvasContext, guides: Guides, size: { w: number; h: number }): TemplateResult {
  const column = guides.x !== undefined ? ctx.toScreen([guides.x, 0])[0] : null;
  const row = guides.z !== undefined ? ctx.toScreen([0, guides.z])[1] : null;
  const [px, py] = guides.point ? ctx.toScreen(guides.point) : [0, 0];
  return svg`<g pointer-events="none">
    ${column !== null ? svg`<line class="nf-guide" x1=${column} y1="0" x2=${column} y2=${size.h} />` : nothing}
    ${row !== null ? svg`<line class="nf-guide" x1="0" y1=${row} x2=${size.w} y2=${row} />` : nothing}
    ${(guides.lines ?? []).map((l) => runOn(ctx, l))}
    ${guides.point ? svg`<circle class="nf-snap" cx=${px} cy=${py} r="9" />` : nothing}
  </g>`;
}

export function draftLayer(ctx: CanvasContext, sketch: Sketch | null, tool: string, draft: readonly Vec2[], cursor: Vec2 | null): Layer {
  if (sketch) return sketchLayer(ctx, sketch);
  if (tool !== "polygon" && tool !== "measure") return nothing;
  return outlineLayer(ctx, draft, cursor, tool === "measure");
}

/** A temporary ruler measurement, separate from the room and polygon drafts. */
export function rulerLayer(ctx: CanvasContext, ruler: RulerMeasurement | null, cursor: Vec2 | null): Layer {
  if (!ruler) return nothing;
  const end = ruler.end ?? cursor;
  const [a, b] = [ctx.toScreen(ruler.start), end ? ctx.toScreen(end) : null];
  return svg`<g pointer-events="none">
    ${b ? svg`<line class="nf-ruler-line" x1=${a[0]} y1=${a[1]} x2=${b[0]} y2=${b[1]} />
      <circle class="nf-ruler-point" cx=${b[0]} cy=${b[1]} r="5" />
      <text class="nf-dim" text-anchor="middle" x=${(a[0] + b[0]) / 2} y=${(a[1] + b[1]) / 2 - 9}>${metres(ctx, rulerDistance(ruler.start, end!))}</text>` : nothing}
    <circle class="nf-ruler-point" cx=${a[0]} cy=${a[1]} r="5" />
  </g>`;
}
