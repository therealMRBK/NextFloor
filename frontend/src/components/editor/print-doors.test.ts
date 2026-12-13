import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyBuilding, newFloor, type Opening } from "../../model.ts";
import { opening } from "../../entities/fixtures.ts";
import { floorSvg } from "./print.ts";

const texts = { title: "", room: "", floorArea: "", living: "", low: "", total: "", note: "", area: (m: number) => `${m}`, length: (m: number) => `${m}` };

/** The first door arc of a 4 x 3 room with its door in the top wall (x 0.5 to 1.5): the hinge and the leaf's end. */
function arc(extra: Partial<Opening>): { hinge: [number, number]; leaf: [number, number] } {
  const f = newFloor("eg", "EG", 0);
  f.rooms.push({ id: "r1", name: "R", area_id: null, points: [[0, 0], [4, 0], [4, 3], [0, 3]], floor_material: "wood" });
  f.openings.push(opening("d", "r1", "door", extra));
  const svg = floorSvg(emptyBuilding(), f, [], texts, { names: false });
  const m = /<path d="M ([\d.-]+) ([\d.-]+) L ([\d.-]+) ([\d.-]+) A/.exec(svg);
  assert.ok(m, "a door arc is drawn");
  return { hinge: [Number(m![1]), Number(m![2])], leaf: [Number(m![3]), Number(m![4])] };
}

test("the exported plan draws a door like the editor: into the room, or out of it (#172)", () => {
  const inward = arc({ swing: "in" });
  assert.ok(inward.leaf[1] > inward.hinge[1], "swing in: the leaf stands in the room (towards +z)");
  const outward = arc({ swing: "out" });
  assert.ok(outward.leaf[1] < outward.hinge[1], "swing out: the leaf stands outside the room");
});

test("the exported plan hinges a door on the side that was chosen, seen from the room (#172)", () => {
  // seen from inside the room, looking at the top wall (north), left is west: the smaller x
  const left = arc({ hinge: "left" });
  const right = arc({ hinge: "right" });
  assert.ok(left.hinge[0] < right.hinge[0], "left hinge at the west end, right hinge at the east end");
});

/** Every door arc of a 4 x 3 room with a 1.5 m door in the top wall: where it is hinged (x) and its radius, west to east. */
function arcs(extra: Partial<Opening>): { x: number; radius: number }[] {
  const f = newFloor("eg", "EG", 0);
  f.rooms.push({ id: "r1", name: "R", area_id: null, points: [[0, 0], [4, 0], [4, 3], [0, 3]], floor_material: "wood" });
  f.openings.push(opening("d", "r1", "door", { offset: 1, width: 1.5, ...extra }));
  const svg = floorSvg(emptyBuilding(), f, [], texts, { names: false });
  const found = [...svg.matchAll(/<path d="M ([\d.-]+) [\d.-]+ L [\d.-]+ [\d.-]+ A ([\d.-]+) /g)].map((m) => ({ x: Number(m[1]), radius: +Number(m[2]).toFixed(6) }));
  return found.sort((a, b) => a.x - b.x);
}

test("the exported plan draws unequal door leaves where they meet, the main leaf at the hinge side (#271)", () => {
  assert.deepEqual(arcs({ leaves: 2 }).map((a) => a.radius), [0.75, 0.75], "no split: two equal halves");
  assert.deepEqual(arcs({ leaves: 2, split: 0.6, hinge: "left" }).map((a) => a.radius), [0.9, 0.6], "hinged left (west): the wide leaf in the west");
  assert.deepEqual(arcs({ leaves: 2, split: 0.6, hinge: "right" }).map((a) => a.radius), [0.6, 0.9], "hinged right: the wide leaf in the east");
  assert.deepEqual(arcs({ leaves: 1, split: 0.6 }).map((a) => a.radius), [1.5], "one leaf takes the whole door");
});
