import assert from "node:assert/strict";
import { mock, test } from "node:test";
import { swallowPressClick } from "./press-guard.ts";

const FINGER = 7;
const OTHER = 8;

/** A page on which pointer 7 has opened a menu with a long press and is still down; it counts the clicks that get through. */
function page() {
  const target = new EventTarget();
  let clicks = 0;
  swallowPressClick(target, FINGER);
  target.addEventListener("click", () => clicks++);
  return {
    send: (type: string, pointerId?: number, detail = 1) => target.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), { pointerId, ...(type === "click" ? { detail } : {}) })),
    clicks: () => clicks,
  };
}

test("the click that ends a long press does nothing, the next tap counts", () => {
  for (const id of [FINGER, undefined]) {
    const { send, clicks } = page();
    send("pointerup", FINGER);
    send("click", id);
    assert.equal(clicks(), 0);
    send("pointerdown", FINGER);
    send("pointerup", FINGER);
    send("click", id);
    assert.equal(clicks(), 1);
  }
});

test("a second finger or a key while the finger is still down does not end the guard, and gets through itself", () => {
  const { send, clicks } = page();
  send("keydown");
  send("pointerdown", OTHER);
  send("pointerup", OTHER);
  send("click", OTHER);
  assert.equal(clicks(), 1);
  send("pointerup", FINGER);
  send("click", FINGER);
  assert.equal(clicks(), 1);
});

test("a click without a pointer, from a screen reader or a key, always gets through", () => {
  const { send, clicks } = page();
  send("click", -1, 0);
  send("pointerup", FINGER);
  send("click", -1, 0);
  send("click", undefined, 0);
  assert.equal(clicks(), 3);
});

test("an interrupted press leaves nothing behind", () => {
  const { send, clicks } = page();
  send("pointercancel", FINGER);
  send("click", FINGER);
  assert.equal(clicks(), 1);
});

test("a long press that ends without a click does not swallow the next tap", () => {
  const { send, clicks } = page();
  send("pointerup", FINGER);
  send("pointerdown", OTHER);
  send("click", OTHER);
  assert.equal(clicks(), 1);
});

test("another finger that presses before the late click of the long press does not let that click through", () => {
  for (const id of [FINGER, undefined]) {
    const { send, clicks } = page();
    send("pointerup", FINGER);
    send("pointerdown", OTHER);
    send("click", id);
    assert.equal(clicks(), 0);
    send("pointerup", OTHER);
    send("click", id === undefined ? undefined : OTHER);
    assert.equal(clicks(), 1);
  }
});

test("another finger that was already down and lifts last keeps its own click", () => {
  for (const id of [OTHER, undefined]) {
    const { send, clicks } = page();
    send("pointerdown", OTHER);
    send("pointerup", FINGER);
    send("pointerup", OTHER);
    send("click", id);
    assert.equal(clicks(), 1);
  }
});

test("a click long after the release counts, also without a press before it", () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const { send, clicks } = page();
    mock.timers.tick(5000); // the finger is still down
    send("pointerup", FINGER);
    mock.timers.tick(1000);
    send("click", FINGER);
    assert.equal(clicks(), 1);
  } finally {
    mock.timers.reset();
  }
});
