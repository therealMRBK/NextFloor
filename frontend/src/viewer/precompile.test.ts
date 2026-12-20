import assert from "node:assert/strict";
import { test } from "node:test";
import { precompile } from "./precompile.ts";

const fake = (compileAsync: () => Promise<unknown>, lost = false) =>
  ({ getContext: () => ({ isContextLost: () => lost }), compileAsync }) as never;
const run = (r: never, debug = false) => new Promise<number>((resolve) => { let n = 0; precompile(r, {} as never, {} as never, () => { n++; setTimeout(() => resolve(n), 0); }, debug); });

test("precompile calls done once when the compile succeeds, fails, throws or the context is lost (#307)", async () => {
  assert.equal(await run(fake(() => Promise.resolve())), 1);
  assert.equal(await run(fake(() => Promise.reject(new Error("x")))), 1);
  assert.equal(await run(fake(() => { throw new Error("x"); })), 1);
  let called = false;
  assert.equal(await run(fake(() => ((called = true), Promise.resolve()), true)), 1);
  assert.equal(called, false);
});


test("precompile diagnostics report the start and every outcome only when enabled (#307)", async (t) => {
  const info = t.mock.method(console, "info", () => undefined);
  const cases = [
    [fake(() => Promise.resolve()), /shaders ready in \d+ ms/],
    [fake(() => Promise.reject(new Error("x"))), /shader precompile failed after \d+ ms/],
    [fake(() => { throw new Error("x"); }), /shader precompile could not start/],
    [fake(() => Promise.resolve(), true), /shader precompile skipped \(WebGL context lost\)/],
  ] as const;
  for (const [renderer, outcome] of cases) {
    assert.equal(await run(renderer), 1);
    assert.equal(info.mock.callCount(), 0);
    assert.equal(await run(renderer, true), 1);
    assert.equal(info.mock.callCount(), 2);
    assert.match(String(info.mock.calls[0].arguments[0]), /shader precompile started/);
    assert.match(String(info.mock.calls[1].arguments[0]), outcome);
    info.mock.resetCalls();
  }
});
