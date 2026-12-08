import assert from "node:assert/strict";
import { test } from "node:test";
import { foldKey, loadFolds, rememberFold } from "./fold-memory.ts";

function store(initial?: string) {
  const data: Record<string, string> = initial ? { "nextfloor.sideFolds": initial } : {};
  return { getItem: (k: string) => data[k] ?? null, setItem: (k: string, v: string) => void (data[k] = v) };
}

test("a section is keyed by its heading text, whitespace folded", () => {
  assert.equal(foldKey("  🎛️  Quick\n controls "), "🎛️ Quick controls");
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
