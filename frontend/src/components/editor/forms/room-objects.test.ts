import assert from "node:assert/strict";
import { test } from "node:test";
import type { Floor, Furniture, Room } from "../../../model.ts";
import { filterObjects, isLinked, objectsInRoom, type ObjectFilter } from "./room-objects.ts";

const room = { id: "r", points: [[0, 0], [4, 0], [4, 3], [0, 3]] } as unknown as Room;
const item = (id: string, x: number, z: number, extra: Partial<Furniture> = {}) => ({ id, type: "sofa", x, z, rotation: 0, w: 1, d: 1, h: 1, variant: null, ...extra }) as Furniture;
const floor = (furniture: Furniture[]) => ({ furniture }) as unknown as Floor;

test("only the items whose centre lies inside the room are listed", () => {
  const list = objectsInRoom(floor([item("in", 1, 1), item("out", 9, 9), item("edge", 3.9, 2.9)]), room, (f) => f.id);
  assert.deepEqual(list.map((f) => f.id), ["edge", "in"]);
});

test("the list is ordered by name with numbers in natural order, then by id", () => {
  const names: Record<string, string> = { a: "Lampe 10", b: "Lampe 2", c: "Lampe 2" };
  const list = objectsInRoom(floor([item("a", 1, 1), item("c", 2, 1), item("b", 1, 2)]), room, (f) => names[f.id]);
  assert.deepEqual(list.map((f) => f.id), ["b", "c", "a"]);
});

test("a linked entity is recognised", () => {
  assert.equal(isLinked(item("x", 1, 1, { entity: "light.a" })), true);
  assert.equal(isLinked(item("x", 1, 1)), false);
});

test("the list can be searched by name or type and narrowed to linked, unlinked or lamps (#180)", () => {
  const items = [item("sofa", 1, 1), item("lamp", 1, 1, { type: "lamp_ceiling", entity: "light.a" }), item("tv", 1, 1, { type: "tv", entity: "media_player.tv" })];
  const label = (f: Furniture) => ({ sofa: "Sofa", lamp: "Deckenlampe", tv: "Fernseher" })[f.id]!;
  const ids = (query: string, filter: ObjectFilter) => filterObjects(items, query, filter, label).map((f) => f.id);
  assert.deepEqual(ids("", "all"), ["sofa", "lamp", "tv"]);
  assert.deepEqual(ids("lampe", "all"), ["lamp"]);
  assert.deepEqual(ids("TV", "all"), ["tv"], "the type id counts too");
  assert.deepEqual(ids("", "linked"), ["lamp", "tv"]);
  assert.deepEqual(ids("", "unlinked"), ["sofa"]);
  assert.deepEqual(ids("", "lamps"), ["lamp"]);
});
