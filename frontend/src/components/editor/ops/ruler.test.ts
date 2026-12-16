import assert from "node:assert/strict";
import test from "node:test";
import { rulerAfterGesture, rulerDistance } from "./ruler.ts";

test("a temporary ruler reports plan-coordinate distance in metres", () => {
  assert.equal(rulerDistance([1, 2], [4, 6]), 5);
});

test("a tap keeps the starting point and a distinct endpoint completes the measurement", () => {
  assert.deepEqual(rulerAfterGesture([1, 2], [1, 2], false), { start: [1, 2], end: null });
  assert.deepEqual(rulerAfterGesture([1, 2], [4, 6], true), { start: [1, 2], end: [4, 6] });
});

test("a zero-length gesture cannot complete a ruler measurement", () => {
  assert.deepEqual(rulerAfterGesture([1, 2], [1, 2], true), { start: [1, 2], end: null });
});
