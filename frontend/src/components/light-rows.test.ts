import assert from "node:assert/strict";
import test from "node:test";
import { dropIndex, groupLights, loadLightFolds, loadLightOrder, loadOpenGroups, mergeOrder, moveEntry, orderKey, orderLights, saveLightFolds, saveLightOrder, saveOpenGroups } from "./light-rows.ts";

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

test("the lights of a group stand under it, in the smallest group they belong to", () => {
  const light = (id: string, ...members: string[]) => ({ entity_id: id, attributes: members.length ? { entity_id: members } : {} });
  const tree = (list: ReturnType<typeof light>[]) => Object.fromEntries([...groupLights(list)].map(([k, v]) => [k ?? "top", v.map((l) => l.entity_id).join("")]));
  assert.deepEqual(tree([light("a"), light("b")]), { top: "ab" });
  assert.deepEqual(tree([light("b"), light("x"), light("G", "a", "b", "elsewhere"), light("a")]), { top: "xG", G: "ba" });
  assert.deepEqual(tree([light("H", "G", "a", "b", "c"), light("G", "a", "b"), light("a"), light("b"), light("c")]), { top: "H", H: "Gc", G: "ab" });
  // a light whose group is not in this room, and groups that hold themselves or each other, stay visible
  assert.deepEqual(tree([light("a"), light("G", "G", "a")]), { top: "G", G: "a" });
  assert.deepEqual(tree([light("G", "H", "a"), light("H", "G"), light("a")]), { top: "GH", G: "a" });
});

test("opened groups are remembered apart from the folded lights", () => {
  const kept = new Map<string, string>();
  const store = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) };
  saveOpenGroups(store, new Set(["light.g"]));
  saveLightFolds(store, new Set(["light.a"]));
  assert.deepEqual([...loadOpenGroups(store)], ["light.g"]);
  assert.deepEqual([...loadLightFolds(store)], ["light.a"]);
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

/** Home Assistant's storage for the user; `held` keeps the writes waiting until they are let through. */
function storage(held = false) {
  const kept = new Map<string, unknown>();
  const waiting: (() => void)[] = [];
  const written: unknown[] = [];
  let fail = false;
  const callWS = async <T,>(m: Record<string, unknown>) => {
    const key = m.key as string;
    if (m.type === "frontend/get_user_data") return { value: kept.get(key) ?? null } as T;
    if (held) await new Promise<void>((go) => waiting.push(go));
    if (fail) throw new Error("offline");
    written.push(m.value);
    kept.set(key, m.value);
    return null as T;
  };
  const tick = () => new Promise<void>((done) => setImmediate(done));
  return { hass: { callWS } as Parameters<typeof saveLightOrder>[0], kept, written, tick, release: () => (waiting.shift()?.(), tick()), failing: (on: boolean) => (fail = on) };
}

test("two devices that sort different rooms keep both orders", async () => {
  const { hass } = storage();
  await Promise.all([saveLightOrder(hass, orderKey("living"), ["light.b", "light.a"]), saveLightOrder(hass, orderKey("bath"), ["light.y", "light.x"])]);
  assert.deepEqual(await loadLightOrder(hass, orderKey("living")), ["light.b", "light.a"]);
  assert.deepEqual(await loadLightOrder(hass, orderKey("bath")), ["light.y", "light.x"]);
});

test("quick moves in one room are written one after another, the last one last", async () => {
  const s = storage(true);
  const key = orderKey("living");
  const all = [["1"], ["2"], ["3"]].map((ids) => saveLightOrder(s.hass, key, ids));
  await s.tick();
  for (const _ of all) await s.release();
  await Promise.all(all);
  assert.deepEqual(s.written, [["1"], ["2"], ["3"]]);
  assert.deepEqual(s.kept.get(key), ["3"]);
});

test("a failed write does not hold up the next one", async () => {
  const s = storage(true);
  const key = orderKey("living");
  s.failing(true);
  const first = assert.rejects(saveLightOrder(s.hass, key, ["1"]));
  await s.tick();
  const second = saveLightOrder(s.hass, key, ["2"]);
  await s.release();
  s.failing(false);
  await s.release();
  await Promise.all([first, second]);
  assert.deepEqual(s.kept.get(key), ["2"]);
});

test("any room id works, and a room called outside is not the outside", async () => {
  const { hass } = storage();
  for (const room of ["constructor", "__proto__", "outside"]) assert.equal(await loadLightOrder(hass, orderKey(room)), undefined);
  assert.notEqual(orderKey("outside"), orderKey(null));
  await saveLightOrder(hass, orderKey("outside"), ["light.a"]);
  assert.equal(await loadLightOrder(hass, orderKey(null)), undefined);
});

test("a broken stored order is none", async () => {
  const s = storage();
  s.kept.set(orderKey("living"), { light: 1 });
  assert.equal(await loadLightOrder(s.hass, orderKey("living")), undefined);
  s.kept.set(orderKey("living"), ["light.a", 3]);
  assert.deepEqual(await loadLightOrder(s.hass, orderKey("living")), ["light.a"]);
});
