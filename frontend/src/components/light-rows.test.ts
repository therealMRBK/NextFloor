import assert from "node:assert/strict";
import test from "node:test";
import { dropIndex, loadLightFolds, loadLightOrders, mergeOrder, moveEntry, orderLights, saveLightFolds, saveLightOrder } from "./light-rows.ts";

const lights = ["light.a", "light.b", "light.c"].map((entity_id) => ({ entity_id }));
const ids = (list: { entity_id: string }[]) => list.map((l) => l.entity_id.slice(-1)).join("");

test("lights follow the user's order, lights it does not know come after it", () => {
  assert.equal(ids(orderLights(lights, undefined)), "abc");
  assert.equal(ids(orderLights(lights, ["light.c", "light.a", "light.b"])), "cab");
  assert.equal(ids(orderLights(lights, ["light.gone", "light.c"])), "cab");
  assert.equal(ids(lights), "abc");
});

test("hidden lights keep their place when the shown ones are reordered", () => {
  assert.deepEqual(mergeOrder(undefined, ["a", "b", "c"], ["b", "a", "c"]), ["b", "a", "c"]);
  assert.deepEqual(mergeOrder(["a", "hidden", "b"], ["a", "b", "hidden"], ["b", "a"]), ["b", "hidden", "a"]);
  assert.deepEqual(mergeOrder(["a", "away", "b"], ["a", "b", "new"], ["b", "a"]), ["b", "away", "a", "new"]);
  assert.deepEqual(mergeOrder([], ["a", "b", "hidden"], ["b", "a"]), ["b", "a", "hidden"]);
});

test("a dragged row lands where its edge passes the middle of a neighbour", () => {
  const rows = [0, 50, 100].map((top) => ({ top, height: 50 }));
  assert.equal(dropIndex(rows, 0, 0), 0);
  assert.equal(dropIndex(rows, 0, 24), 0);
  assert.equal(dropIndex(rows, 0, 30), 1);
  assert.equal(dropIndex(rows, 0, 90), 2);
  assert.equal(dropIndex(rows, 2, -30), 1);
  assert.equal(dropIndex(rows, 2, -100), 0);
  assert.deepEqual(moveEntry(["a", "b", "c"], 0, 2), ["b", "c", "a"]);
  assert.deepEqual(moveEntry(["a", "b", "c"], 2, 0), ["c", "a", "b"]);
});

test("folded lights are remembered, broken storage starts unfolded", () => {
  let kept: string | null = null;
  const store = { getItem: () => kept, setItem: (_: string, v: string) => void (kept = v) };
  assert.equal(loadLightFolds(store).size, 0);
  saveLightFolds(store, new Set(["light.a"]));
  assert.deepEqual([...loadLightFolds(store)], ["light.a"]);
  kept = "{broken";
  assert.equal(loadLightFolds(store).size, 0);
  const refuses = { getItem: () => { throw new Error("no"); }, setItem: () => { throw new Error("no"); } };
  assert.equal(loadLightFolds(refuses).size, 0);
  assert.doesNotThrow(() => saveLightFolds(refuses, new Set(["light.a"])));
});

test("saving a room's order keeps the other rooms", async () => {
  let value: unknown = { bath: ["light.x"], broken: 3 };
  const hass = { callWS: async <T,>(m: Record<string, unknown>) => { if (m.type === "frontend/set_user_data") value = m.value; return { value } as T; } };
  await saveLightOrder(hass, "living", ["light.b", "light.a"]);
  assert.deepEqual(value, { bath: ["light.x"], living: ["light.b", "light.a"] });
  assert.deepEqual(await loadLightOrders(hass), value);
});
