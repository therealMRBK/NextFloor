import assert from "node:assert/strict";
import { test } from "node:test";
import { precompile } from "./precompile.ts";

const fake = (compileAsync: () => Promise<unknown>, lost = false) =>
  ({ getContext: () => ({ isContextLost: () => lost }), compileAsync }) as never;
const run = (r: never) => new Promise<number>((resolve) => { let n = 0; precompile(r, {} as never, {} as never, () => { n++; setTimeout(() => resolve(n), 0); }); });

test("precompile calls done once when the compile succeeds, fails, throws or the context is lost (#307)", async () => {
  assert.equal(await run(fake(() => Promise.resolve())), 1);
  assert.equal(await run(fake(() => Promise.reject(new Error("x")))), 1);
  assert.equal(await run(fake(() => { throw new Error("x"); })), 1);
  let called = false;
  assert.equal(await run(fake(() => ((called = true), Promise.resolve()), true)), 1);
  assert.equal(called, false);
});
