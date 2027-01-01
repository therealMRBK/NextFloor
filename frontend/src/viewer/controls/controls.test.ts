import assert from "node:assert/strict";
import { test } from "node:test";
import { PerspectiveCamera } from "three";
import { canGrabPointer, OrbitControls, walkKey } from "./controls.ts";

test("walking keys go by their place on the keyboard, so AZERTY walks with Z Q S D", () => {
  // QWERTY and QWERTZ
  assert.equal(walkKey({ code: "KeyW", key: "w" }), "w");
  assert.equal(walkKey({ code: "KeyA", key: "a" }), "a");
  // AZERTY: Z sits where W is, Q where A is, A where Q is
  assert.equal(walkKey({ code: "KeyW", key: "z" }), "w");
  assert.equal(walkKey({ code: "KeyA", key: "q" }), "a");
  assert.equal(walkKey({ code: "KeyQ", key: "a" }), "q");
  // arrows, and a browser without code
  assert.equal(walkKey({ code: "ArrowUp", key: "ArrowUp" }), "arrowup");
  assert.equal(walkKey({ key: "D" }), "d");
  // other keys
  assert.equal(walkKey({ code: "KeyZ", key: "w" }), null);
  assert.equal(walkKey({ code: "Space", key: " " }), null);
});

test("Ctrl and Shift + left-drag take precedence over grabbing an object", () => {
  assert.equal(canGrabPointer({ button: 0, ctrlKey: true, shiftKey: false }), false);
  assert.equal(canGrabPointer({ button: 0, ctrlKey: false, shiftKey: true }), false);
  assert.equal(canGrabPointer({ button: 0, ctrlKey: false, shiftKey: false }), true);
  assert.equal(canGrabPointer({ button: 1, ctrlKey: false, shiftKey: false }), false);
});

test("two fingers sideways on a trackpad move the view, up and down zoom, a pinch only zooms", () => {
  (globalThis as { window?: unknown }).window ??= new EventTarget();
  const wheel = (deltaX: number, deltaY: number, more: object = {}) => {
    const el = Object.assign(new EventTarget(), { clientHeight: 600, clientWidth: 800, setPointerCapture() {}, getBoundingClientRect: () => ({ left: 0, top: 0 }) });
    const controls = new OrbitControls(el as unknown as HTMLElement, new PerspectiveCamera(), { change() {}, tap() {}, doubleTap() {}, hold: () => false });
    const [radius, x, z] = [controls.view.radius, controls.view.target.x, controls.view.target.z];
    const e = Object.assign(new Event("wheel", { cancelable: true }), { deltaX, deltaY, deltaMode: 0, ctrlKey: false, ...more });
    el.dispatchEvent(e);
    controls.dispose();
    assert.ok(e.defaultPrevented, "the page behind stays where it is");
    return { zoomed: Math.sign(controls.view.radius - radius), moved: Math.hypot(controls.view.target.x - x, controls.view.target.z - z), right: (controls.view.target.x - x) * Math.cos(controls.view.theta) - (controls.view.target.z - z) * Math.sin(controls.view.theta) };
  };
  const side = wheel(40, 6);
  assert.equal(side.zoomed, 0);
  assert.ok(side.right > 0, "the picture follows the fingers");
  assert.ok(wheel(-40, 6).right < 0);
  assert.deepEqual([wheel(6, 40).zoomed, wheel(6, 40).moved], [1, 0]);
  assert.deepEqual([wheel(9, -3, { ctrlKey: true }).zoomed, wheel(9, -3, { ctrlKey: true }).moved], [-1, 0]);
});
