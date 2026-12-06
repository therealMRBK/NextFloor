import assert from "node:assert/strict";
import { test } from "node:test";
import { aimReach, dragStep, facingAngle, gridPositionAfter, hasLeftStart, headingAngle, alongHeading, angleSnapped, cornerWithAngle, headingOf, interiorAngle, outlineWithCornerAt, shifted, stepAt, steppedDelta } from "./drags.ts";
import type { Vec2 } from "../../../model.ts";

test("the pointer's distance is counted in whole grid steps", () => {
  assert.deepEqual(steppedDelta([0, 0], [0.26, -0.24], 0.1), [0.30000000000000004, -0.2]);
  assert.equal(dragStep(0.1, false), 0.1);
  assert.equal(dragStep(0.1, true), 0.01);
});

test("a drag starts once the pointer has left the circle around its start", () => {
  assert.equal(hasLeftStart([0, 0], [3, 3]), false);
  assert.equal(hasLeftStart([0, 0], [4, 4]), true);
  assert.equal(hasLeftStart([0, 0], [3, 3], 4), true);
});

test("headings count counter-clockwise on screen from pointing right (z runs down) (#251)", () => {
  assert.equal(headingOf([0, 0], [2, 0]), 0);
  assert.equal(headingOf([0, 0], [0, -2]), 90);
  assert.equal(headingOf([0, 0], [-1, 1]), 225);
  assert.deepEqual(alongHeading([1, 1], 2, 90), [1, -1]);
  assert.deepEqual(alongHeading([0, 0], 1, 45), [0.707, -0.707]);
});

test("with Shift a wall turns in whole 15° steps and keeps its length on the grid (#251)", () => {
  assert.deepEqual(angleSnapped([0, 0], [5, 0.3], 15, 0.1), [5, 0]);
  assert.deepEqual(angleSnapped([0, 0], [0.2, 5], 15, 0.1), [0, 5]);
  assert.deepEqual(angleSnapped([0, 0], [2.1, -2], 15, 0.1), alongHeading([0, 0], 2.9, 45));
});

test("typed walls: the first heads where the angle says, the next turn against the last one, and 8 × 45° closes a tower (#251, #252)", () => {
  assert.deepEqual(stepAt([[0, 0]], 3, 90), [0, -3]);
  assert.deepEqual(stepAt([[0, 0], [3, 0]], 2, 90), [3, -2]);
  assert.deepEqual(stepAt([[0, 0], [3, 0]], 2, -90), [3, 2]);
  const tower: Vec2[] = [[0, 0]];
  for (let i = 0; i < 8; i++) tower.push(stepAt(tower, 1, tower.length === 1 ? 0 : 45));
  const [first, last] = [tower[0], tower[8]];
  assert.ok(Math.hypot(last[0] - first[0], last[1] - first[1]) < 0.01, `ends ${last} near the start`);
});

test("a corner's angle inside the room can be typed: the next corner turns about it, the wall keeps its length (#251)", () => {
  const square: Vec2[] = [[0, 0], [4, 0], [4, 4], [0, 4]];
  for (const points of [square, [...square].reverse()]) {
    assert.equal(interiorAngle(points, 1), 90);
    const turned = cornerWithAngle(points, 1, 135);
    assert.equal(interiorAngle(turned, 1), 135);
    const [c, n] = [turned[1], turned[2]];
    assert.ok(Math.abs(Math.hypot(n[0] - c[0], n[1] - c[1]) - 4) < 0.002, "the wall to the next corner keeps its length");
    assert.deepEqual(turned.filter((_, i) => i !== 2), points.filter((_, i) => i !== 2), "only the next corner moves");
  }
  const slant: Vec2[] = [[0, 0], [4, 0], [4, 2], [2, 4], [0, 4]];
  assert.equal(interiorAngle(slant, 2), 135);
});

test("a piece lands on the grid after the pointer moved it", () => {
  assert.deepEqual(gridPositionAfter([1.04, 2], [0, 0], [0.52, 0.3], 0.1), [1.6, 2.3]);
  assert.deepEqual(shifted([1, 1], [0.0004, 2]), [1, 3]);
});

test("facing: 0° looks towards +z, and the angle turns with the pointer in steps", () => {
  assert.equal(facingAngle([0, 0], [0, 5], 15), 0);
  assert.equal(facingAngle([0, 0], [-5, 0], 15), 90);
  assert.equal(facingAngle([0, 0], [0, -5], 15), 180);
  assert.equal(facingAngle([0, 0], [5, 0], 15), 270);
  assert.equal(facingAngle([0, 0], [-5, 0.3], 1), 87);
});

test("the ground field's heading counts from up in the plan", () => {
  assert.equal(headingAngle([0, 0], [0, -5], 15), 0);
  assert.equal(headingAngle([0, 0], [5, 0], 15), 90);
  assert.equal(headingAngle([0, 0], [-5, 0], 15), -90);
});

test("a camera's reach follows the pointer's distance within its limits", () => {
  assert.equal(aimReach([0, 0], [3, 4]), 5);
  assert.equal(aimReach([0, 0], [0.1, 0]), 0.5);
  assert.equal(aimReach([0, 0], [100, 0]), 50);
});

test("dragging a corner of a rectangular area drags its neighbours along one axis each", () => {
  const rect: [number, number][] = [[0, 0], [4, 0], [4, 2], [0, 2]];
  assert.deepEqual(outlineWithCornerAt(rect, 2, [5.0004, 3]), [[0, 0], [5, 0], [5, 3], [0, 3]]);
  const triangle: [number, number][] = [[0, 0], [4, 0], [0, 3]];
  assert.deepEqual(outlineWithCornerAt(triangle, 1, [6, 1]), [[0, 0], [6, 1], [0, 3]]);
});

test("with free set only the dragged corner of a rectangle moves, so it becomes a free shape (#160)", () => {
  const rect: [number, number][] = [[0, 0], [4, 0], [4, 2], [0, 2]];
  assert.deepEqual(outlineWithCornerAt(rect, 2, [5, 3], true), [[0, 0], [4, 0], [5, 3], [0, 2]]);
});
