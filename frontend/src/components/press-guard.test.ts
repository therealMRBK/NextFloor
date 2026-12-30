import assert from "node:assert/strict";
import { mock, test } from "node:test";
import { swallowPressClick } from "./press-guard.ts";

/** A page that counts the clicks that get through. */
function page() {
  const target = new EventTarget();
  let clicks = 0;
  swallowPressClick(target);
  target.addEventListener("click", () => clicks++);
  return { send: (...types: string[]) => types.forEach((type) => target.dispatchEvent(new Event(type, { cancelable: true }))), clicks: () => clicks };
}

test("the click that ends a long press does nothing, the next tap counts", () => {
  const { send, clicks } = page();
  send("pointerup", "click");
  assert.equal(clicks(), 0);
  send("pointerdown", "pointerup", "click");
  assert.equal(clicks(), 1);
});

test("a long press that ends without a click does not swallow the next tap or key", () => {
  for (const next of ["pointerdown", "keydown"]) {
    const { send, clicks } = page();
    send("pointerup", next, "click");
    assert.equal(clicks(), 1, next);
  }
});

test("a click long after the release counts, also without a press before it", () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const { send, clicks } = page();
    mock.timers.tick(5000); // the finger is still down
    send("pointerup");
    mock.timers.tick(1000);
    send("click");
    assert.equal(clicks(), 1);
  } finally {
    mock.timers.reset();
  }
});
