import assert from "node:assert/strict";
import test from "node:test";
import type { HomeAssistant } from "../types.ts";
import { laundryNow } from "./laundry.ts";

const NOW = Date.parse("2026-12-30T12:00:00Z");
const home = (states: Record<string, string | [string, Record<string, unknown>]>): HomeAssistant =>
  ({
    states: Object.fromEntries(Object.entries(states).map(([id, s]) => [id, { entity_id: id, state: Array.isArray(s) ? s[0] : s, attributes: Array.isArray(s) ? s[1] : {} }])),
    entities: Object.fromEntries(Object.keys(states).map((entity_id) => [entity_id, { entity_id, device_id: "machine" }])),
  }) as unknown as HomeAssistant;
const now = (states: Parameters<typeof home>[0], running = false) => laundryNow(home(states), Object.keys(states)[0], running, NOW);

test("a running machine tells its stage, its progress and the time left", () => {
  const states = {
    "switch.washer_power": "on",
    "sensor.washer_machine_state": "run",
    "sensor.washer_job_state": "weight_sensing",
    "sensor.washer_progress_percent": ["40", { unit_of_measurement: "%" }],
    "sensor.washer_completion_time": ["2026-12-30T12:25:00Z", { device_class: "timestamp" }],
  } as Parameters<typeof home>[0];
  assert.deepEqual(now(states), { stage: "sense", minutes: 25, part: 0.4 });
  for (const [word, stage] of [["wash", "wash"], ["Rinsing", "rinse"], ["spin", "spin"], ["Drying", "dry"], ["cooling", "cool"], ["wrinkle_prevent", "run"]])
    assert.equal(now({ ...states, "sensor.washer_job_state": word })?.stage, stage, word);
  assert.equal(now({ ...states, "sensor.washer_machine_state": "pause" })?.stage, "pause");
});

test("finished, idle and switched off are told apart", () => {
  assert.equal(now({ "sensor.washer_machine_state": "stop", "sensor.washer_job_state": "finish" })?.stage, "done");
  assert.equal(now({ "binary_sensor.washer_power": "on", "sensor.washer_machine_state": "stop", "sensor.washer_job_state": "none" })?.stage, "on");
  assert.equal(now({ "binary_sensor.washer_power": "off", "sensor.washer_machine_state": "stop" })?.stage, "off");
  // a stage left over from the last programme does not make an idle machine run
  assert.equal(now({ "switch.washer": "on", "sensor.washer_operation_state": "ready", "sensor.washer_phase": "spin" })?.stage, "on");
});

test("a plug that only knows the power still shows running and off", () => {
  assert.equal(now({ "switch.washer_plug": "on" }, true)?.stage, "run");
  assert.equal(now({ "switch.washer_plug": "off" })?.stage, "off");
});

test("a machine that cannot be reached, or fell silent while running, shows nothing", () => {
  assert.equal(now({ "sensor.washer_machine_state": "unavailable" }), null);
  const running = (seen: string) => now({ "sensor.washer_machine_state": "run", "sensor.washer_last_seen": [seen, { device_class: "timestamp" }] });
  assert.equal(running("2026-12-30T11:40:00Z"), null);
  assert.equal(running("2026-12-30T11:50:00Z")?.stage, "run");
});
