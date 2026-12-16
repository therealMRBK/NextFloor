import type { Vec2 } from "../../../model.ts";

export interface RulerMeasurement {
  start: Vec2;
  end: Vec2 | null;
}

export function rulerDistance(a: Vec2, b: Vec2): number {
  return Math.hypot(b[0] - a[0], b[1] - a[1]);
}

/** A tap starts a measurement; completion requires two distinct plan points. */
export function rulerAfterGesture(start: Vec2, end: Vec2, complete: boolean): RulerMeasurement {
  return complete && rulerDistance(start, end) >= 0.01 ? { start, end } : { start, end: null };
}
