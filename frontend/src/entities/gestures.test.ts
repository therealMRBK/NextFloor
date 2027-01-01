import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";
import { runGesture, tapGate } from "./gestures.ts";

const hass = () => {
  const calls: unknown[][] = [];
  return { calls, hass: { states: {}, callService: (...a: unknown[]) => void calls.push(a) } as never };
};
const from = { dispatchEvent: () => true } as unknown as HTMLElement;
const wait = () => new Promise((r) => setTimeout(r, 40));

test("a toggle gesture switches the piece's entity, none does nothing", () => {
  const h = hass();
  runGesture(h.hass, from, { action: "toggle" }, "light.sofa");
  runGesture(h.hass, from, { action: "toggle" }, null);
  runGesture(h.hass, from, { action: "none" }, "light.sofa");
  assert.deepEqual(h.calls, [["light", "toggle", { entity_id: "light.sofa" }]]);
});

test("the own actions still run like the own buttons", () => {
  const h = hass();
  runGesture(h.hass, from, { action: "service", target: "scene.turn_on", data: { entity_id: "scene.x" } }, null);
  assert.deepEqual(h.calls, [["scene", "turn_on", { entity_id: "scene.x" }]]);
});

test("without a double action a tap runs at once", () => {
  const log: string[] = [];
  tapGate().tap("a", false, () => log.push("tap"), () => log.push("double"));
  assert.deepEqual(log, ["tap"]);
});

test("with a double action a tap waits, a second tap makes it a double, a lone one runs after the delay", async () => {
  const log: string[] = [];
  const gate = tapGate(20);
  const go = () => gate.tap("a", true, () => log.push("tap"), () => log.push("double"));
  go();
  assert.deepEqual(log, []);
  go();
  await wait();
  assert.deepEqual(log, ["double"]);
  go();
  await wait();
  assert.deepEqual(log, ["double", "tap"]);
});

test("a tap on another piece does not turn into a double, and cancel drops the waiting tap", async () => {
  const log: string[] = [];
  const gate = tapGate(20);
  gate.tap("a", true, () => log.push("tap a"), () => log.push("double a"));
  gate.tap("b", true, () => log.push("tap b"), () => log.push("double b"));
  gate.cancel();
  await wait();
  assert.deepEqual(log, ["tap a"]);
});

test("the gate and the 3D controls share one double tap window; a double just before it ends drops the waiting single", async () => {
  const { DOUBLE_TAP_MS } = await import("./double-tap.ts");
  assert.match(readFileSync(new URL("../viewer/controls/controls.ts", import.meta.url), "utf8"), /import \{ DOUBLE_TAP_MS \} from "..\/..\/entities\/double-tap.ts"/);
  const log: string[] = [];
  const gate = tapGate();
  gate.tap("a", true, () => log.push("tap"), () => log.push("double"));
  await new Promise((r) => setTimeout(r, DOUBLE_TAP_MS - 40));
  gate.cancel(); // what a double click from the 3D controls does
  await new Promise((r) => setTimeout(r, 100));
  assert.deepEqual(log, []);
});

test("an own action tells whether it ran: an unfinished one does not", () => {
  const ran = (gesture: object, entity: string | null = "light.sofa") => runGesture(hass().hass, from, gesture as never, entity);
  assert.equal(ran({ action: "more_info" }), false);
  assert.equal(ran({ action: "more_info", target: " " }), false);
  assert.equal(ran({ action: "navigate" }), false);
  assert.equal(ran({ action: "service", target: "nodot" }), false);
  assert.equal(ran({ action: "toggle" }, null), false);
  assert.equal(ran({ action: "none" }), false);
  assert.equal(ran({ action: "more_info", target: "light.a" }), true);
  assert.equal(ran({ action: "service", target: "light.turn_on" }), true);
  assert.equal(ran({ action: "fire_dom_event" }), true);
  assert.equal(ran({ action: "toggle" }), true);
});
