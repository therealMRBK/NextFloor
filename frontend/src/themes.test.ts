import assert from "node:assert/strict";
import { test } from "node:test";
import { editorLook, hexRgb, lightStage, OWN_LOOK_DEFAULT, ownLook, STAGE, stageFor, THEMES } from "./themes.ts";

test("the own look fills from the default, then the house, then the card, skipping bad values", () => {
  assert.deepEqual(ownLook(), OWN_LOOK_DEFAULT);
  const house = { dark: "#111111", lines: "#222222" };
  const card = { lines: "#333333", light: "nope" };
  assert.deepEqual(ownLook(house, card), { ...OWN_LOOK_DEFAULT, dark: "#111111", lines: "#333333" });
  assert.deepEqual(ownLook(null, undefined), OWN_LOOK_DEFAULT);
  assert.ok(THEMES.includes("own"));
  assert.deepEqual(hexRgb("#ff8000"), [255, 128, 0]);
  assert.equal(hexRgb("#fff"), null);
});

test("the own stage takes its background for the sky, and a light one counts as a light stage like day", () => {
  const own = ownLook({ background: "#f0f0f0" });
  assert.deepEqual(stageFor("own", own).day[0], [240, 240, 240]);
  assert.ok(stageFor("own", own).day[1][0] < 240);
  assert.equal(stageFor("neon", own), STAGE.neon);
  assert.equal(lightStage("own", own), true);
  assert.equal(lightStage("own", ownLook()), false);
  assert.equal(lightStage("day", ownLook()), true);
  assert.equal(lightStage("blueprint", own), false);
});

test("natural themes nordic and minimal are light stages while warm_evening is dark", () => {
  const own = ownLook();
  assert.ok(THEMES.includes("nordic"));
  assert.ok(THEMES.includes("warm_evening"));
  assert.ok(THEMES.includes("minimal"));
  assert.equal(lightStage("nordic", own), true);
  assert.equal(lightStage("minimal", own), true);
  assert.equal(lightStage("warm_evening", own), false);
  assert.equal(stageFor("nordic", own), STAGE.nordic);
  assert.equal(stageFor("warm_evening", own), STAGE.warm_evening);
  assert.equal(stageFor("minimal", own), STAGE.minimal);
});

test("the editor's 3D view starts solid and realistic once a wall is painted, for the building, a floor or a room", () => {
  const glass = { theme: "neon", solid: false, walls: "cut" };
  const solid = { theme: "real", solid: true, walls: "auto" };
  const house = (settings: object, floor: object = {}, room: object = {}) => ({ settings, floors: [{ rooms: [{ points: [[0, 0], [4, 0], [4, 3]], ...room }], ...floor }] }) as unknown as Parameters<typeof editorLook>[0];
  assert.deepEqual(editorLook(null), glass);
  assert.deepEqual(editorLook(house({ wall_paint_inside: null }, { wall_paint_outside: null }, { wall_paint: null })), glass);
  assert.deepEqual(editorLook(house({ wall_paint_inside: "#8f0019" })), solid);
  assert.deepEqual(editorLook(house({ wall_paint_outside: "#d4cec0" })), solid);
  assert.deepEqual(editorLook(house({}, { wall_paint_outside: "#d4cec0" })), solid);
  assert.deepEqual(editorLook(house({}, {}, { wall_paint: "#859f6c" })), solid);
  // what the walls do not show as paint changes nothing either
  for (const bad of ["red", "#fff", "", "  "]) assert.deepEqual(editorLook(house({ wall_paint_inside: bad }, { wall_paint_outside: bad }, { wall_paint: bad })), glass, bad);
  assert.deepEqual(editorLook(house({}, {}, { wall_paint: "#859f6c", points: [] })), glass, "a room that is not drawn yet has no walls");
});

test("only the floor shown counts: a colour upstairs leaves an unpainted ground floor as it is", () => {
  const rooms = (wall_paint: string | null) => [{ points: [[0, 0], [4, 0], [4, 3]], wall_paint }];
  const house = (settings: object, outside: string | null = null) => ({ settings, floors: [{ id: "ground", rooms: rooms(null) }, { id: "upper", rooms: rooms("#859f6c"), wall_paint_outside: outside }] }) as unknown as Parameters<typeof editorLook>[0];
  for (const outside of [null, "#d4cec0"]) {
    assert.equal(editorLook(house({}, outside), false, "ground").theme, "neon");
    assert.equal(editorLook(house({}, outside), false, "upper").theme, "real");
  }
  assert.equal(editorLook(house({}), false, null).theme, "real", "every floor in view");
  for (const key of ["wall_paint_inside", "wall_paint_outside"]) assert.equal(editorLook(house({ [key]: "#8f0019" }), false, "ground").theme, "real", "the whole building is painted");
});

test("a paint that is no text is no paint", () => {
  for (const bad of [3, true, {}, []]) assert.equal(editorLook({ settings: { wall_paint_inside: bad }, floors: [{ id: "g", wall_paint_outside: bad, rooms: [{ points: [[0, 0], [4, 0], [4, 3]], wall_paint: bad }] }] } as unknown as Parameters<typeof editorLook>[0]).theme, "neon");
});

test("the roof and energy tools keep their glass house, painted walls or not", () => {
  const painted = { settings: { wall_paint_inside: "#8f0019" }, floors: [] } as unknown as Parameters<typeof editorLook>[0];
  assert.deepEqual(editorLook(painted, true), editorLook(null));
  assert.equal(editorLook(painted).theme, "real");
});
