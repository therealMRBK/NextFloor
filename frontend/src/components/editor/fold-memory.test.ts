import assert from "node:assert/strict";
import { test } from "node:test";
import { foldId, loadFolds, rememberFold } from "./fold-memory.ts";

function store(initial?: string) {
  const data: Record<string, string> = initial ? { "nextfloor.sideFolds": initial } : {};
  return { getItem: (k: string) => data[k] ?? null, setItem: (k: string, v: string) => void (data[k] = v) };
}

const el = (attrs: Record<string, string>) => ({ getAttribute: (n: string) => attrs[n] ?? null });

test("a section is remembered by its fixed id, never by a heading that holds a count or a name", () => {
  // "Favorites 3" and "Favorites 4" are the same section; the heading text is not looked at
  assert.equal(foldId(el({ "data-fold": "favorites" })), "favorites");
  assert.equal(foldId(el({})), null);
  assert.equal(foldId(el({ "data-fold": "" })), null);
});

test("the same id keeps its state while the heading count changes", () => {
  const s = store();
  rememberFold(s, foldId(el({ "data-fold": "card_templates" }))!, true);
  assert.equal(loadFolds(s)["card_templates"], true);
});

test("the memory starts empty when nothing or rubbish is stored", () => {
  assert.deepEqual(loadFolds(store()), {});
  assert.deepEqual(loadFolds(store("{oops")), {});
  assert.deepEqual(loadFolds(store('["a"]')), {});
});

test("open and closed states are remembered next to each other", () => {
  const s = store();
  rememberFold(s, "A", true);
  rememberFold(s, "B", false);
  assert.deepEqual(loadFolds(s), { A: true, B: false });
});

test("a storage that throws does not break anything", () => {
  const broken = {
    getItem: (): string | null => {
      throw new Error("no");
    },
    setItem: (): void => {
      throw new Error("no");
    },
  };
  assert.deepEqual(loadFolds(broken), {});
  assert.doesNotThrow(() => rememberFold(broken, "A", true));
});
