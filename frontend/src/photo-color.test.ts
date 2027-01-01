import assert from "node:assert/strict";
import { test } from "node:test";
import { holdKeys, medianColor, movedSpot, spotAt } from "./photo-color.ts";

const pixels = (colors: number[][]) => ({ data: colors.flatMap((c) => [...c, 255]), width: colors.length, height: 1 });

test("the colour of a spot is its middle colour: a glint and a cable do not shift it", () => {
  const wall = [206, 146, 0];
  assert.equal(medianColor(pixels([wall, [255, 255, 255], wall, wall, [0, 0, 0], wall, wall])), "#ce9200");
});

test("the colour is passed on unchanged, strong or dark", () => {
  for (const [rgb, hex] of [[[124, 0, 22], "#7c0016"], [[0, 0, 0], "#000000"], [[255, 255, 255], "#ffffff"]] as const) assert.equal(medianColor(pixels([[...rgb], [...rgb]])), hex);
});

test("a spot at the edge stays inside the picture", () => {
  for (const [x, y] of [[0, 0], [999, 499], [-20, 700], [500, 250]] as const) {
    const s = spotAt(1000, 500, x, y);
    assert.ok(s.x >= 0 && s.y >= 0 && s.w >= 1 && s.h >= 1 && s.x + s.w <= 1000 && s.y + s.h <= 500);
  }
  assert.deepEqual(spotAt(1000, 500, 500, 250), { x: 485, y: 235, w: 30, h: 30 });
});

test("shortcuts of the page hear no key while the dialog is open, and every key again afterwards", () => {
  const page = new EventTarget();
  const release = holdKeys(page);
  const heard: string[] = [];
  for (const kind of ["keydown", "keyup"]) page.addEventListener(kind, () => void heard.push(kind));
  const press = () => ["keydown", "keyup"].map((kind) => page.dispatchEvent(new Event(kind, { cancelable: true })));
  assert.deepEqual(press(), [true, true], "the dialog's own use of a key is not cancelled");
  assert.deepEqual(heard, []);
  release();
  press();
  assert.deepEqual(heard, ["keydown", "keyup"]);
});

test("arrow keys move the spot, further with Shift, and never off the picture", () => {
  assert.deepEqual(movedSpot("ArrowRight", { x: 500, y: 250 }, 1000, 500), { x: 505, y: 250 });
  assert.deepEqual(movedSpot("ArrowUp", { x: 500, y: 250 }, 1000, 500, true), { x: 500, y: 200 });
  assert.deepEqual(movedSpot("ArrowLeft", { x: 2, y: 250 }, 1000, 500), { x: 0, y: 250 });
  assert.deepEqual(movedSpot("ArrowDown", { x: 2, y: 498 }, 1000, 500, true), { x: 2, y: 499 });
  assert.equal(movedSpot("Enter", { x: 2, y: 2 }, 1000, 500), null);
});

test("the dialog is told of a key the page does not hear", () => {
  const page = new EventTarget();
  const told: string[] = [];
  const release = holdKeys(page, (e) => void told.push(e.type));
  page.addEventListener("keydown", () => void told.push("page"));
  for (const kind of ["keydown", "keyup"]) page.dispatchEvent(new Event(kind));
  release();
  page.dispatchEvent(new Event("keydown"));
  assert.deepEqual(told, ["keydown", "page"]);
});
