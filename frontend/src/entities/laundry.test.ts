import assert from "node:assert/strict";
import test from "node:test";
import type { HassEntity, HomeAssistant } from "../types.ts";
import { isLaundrySensor, laundryNow } from "./laundry.ts";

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

test("switched off wins over a phase and a power reading left over from before, in the plug and in the machine's own words", () => {
  const left = { "sensor.washer_machine_state": "run", "sensor.washer_job_state": "spin", "sensor.washer_completion_time": ["12", { unit_of_measurement: "min" }] } as Parameters<typeof home>[0];
  for (const drawing of [false, true]) {
    assert.deepEqual(now({ "switch.washer_power": "off", ...left }, drawing), { stage: "off", minutes: null, part: null });
    assert.equal(now({ "switch.washer_plug": "off" }, drawing)?.stage, "off");
    for (const word of ["power_off", "Off", "Aus"]) assert.equal(now({ "sensor.washer_current_status": word, "sensor.washer_phase": "spin" }, drawing)?.stage, "off", word);
  }
  // a step that says "off" between programmes does not switch off a machine that is on
  assert.equal(now({ "sensor.washer_machine_state": "run", "sensor.washer_phase": "off" })?.stage, "run");
  assert.equal(now({ "sensor.washer_machine_state": "stop", "sensor.washer_phase": "off" })?.stage, "on");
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

test("what the machine as a whole does goes before words left over from the last programme", () => {
  assert.equal(now({ "sensor.washer_machine_state": "run", "sensor.washer_job_state": "finish" })?.stage, "run");
  assert.equal(now({ "sensor.washer_job_state": "finish", "sensor.washer_machine_state": "run" })?.stage, "run", "also when the step is the linked one");
  assert.equal(now({ "sensor.washer_machine_state": "stop", "sensor.washer_job_state": "spin" })?.stage, "on");
  assert.equal(now({ "sensor.washer_machine_state": "stop", "sensor.washer_phase": "paused" })?.stage, "on");
  for (const left of ["run", "pause", "finish"]) assert.equal(now({ "switch.washer_power": "off", "sensor.washer_machine_state": left })?.stage, "off", left);
});

test("the name of the programme is no stage, and other states of the device are none either", () => {
  assert.equal(now({ "sensor.dryer_machine_state": "run", "sensor.dryer_program_state_name": "none", "sensor.dryer_program": "Wash and dry" })?.stage, "run");
  assert.equal(now({ "sensor.washer_machine_state": "stop", "sensor.washer_cycle": "cotton wash" })?.stage, "on");
  assert.equal(now({ "sensor.washer_machine_state": "run", "sensor.washer_program_phase": "main_wash", "sensor.washer_program": "Spin only" })?.stage, "wash");
  assert.equal(now({ "sensor.washer_machine_state": "stop", "sensor.washer_remote_control_status": "active", "sensor.washer_door_state": "ready" })?.stage, "on");
});

test("the states of LG, Home Connect, Miele and Samsung", () => {
  const one = (id: string, word: string) => now({ [`sensor.washer_${id}`]: word })?.stage;
  const table: [string, Record<string, string>][] = [
    ["current_status", { power_off: "off", initial: "on", detecting: "sense", running: "run", rinsing: "rinse", spinning: "spin", drying: "dry", end: "done", pause: "pause", reserved: "on", steam_softening: "run", refreshing: "run", cooling: "cool", error: "on" }],
    ["operation_state", { inactive: "on", ready: "on", delayedstart: "on", run: "run", pause: "pause", actionrequired: "pause", finished: "done", aborting: "on", "BSH.Common.EnumType.OperationState.Run": "run" }],
    ["job_state", { air_wash: "wash", ai_rinse: "rinse", delay_wash: "on", wrinkle_prevent: "run", freeze_protection: "run", dehumidifying: "dry", internal_care: "run", none: "on" }],
    ["status", { in_use: "run", program_ended: "done", program_interrupted: "pause", rinse_hold: "pause", waiting_to_start: "on", programmed: "on" }],
  ];
  for (const [id, words] of table) for (const [word, stage] of Object.entries(words)) assert.equal(one(id, word), stage, word);
  // Miele: switched on is not running yet
  assert.equal(now({ "sensor.washer_status": "on", "sensor.washer_program_phase": "not_running" })?.stage, "on");
});

test("a Samsung machine read on the home network: the stage sits in the progress sensor, the time left in minutes", () => {
  const dryer = (machine: string, progress: string, power = "on", seen = "2026-12-30T11:59:00Z") =>
    now({
      "sensor.dryer_machine_state": machine,
      "sensor.dryer_progress": progress,
      "sensor.dryer_progress_percent": ["40", { unit_of_measurement: "%" }],
      "sensor.dryer_completion_time": ["25", { device_class: "duration", unit_of_measurement: "min" }],
      "sensor.dryer_job_beginning_status": "none",
      "binary_sensor.dryer_power_state": power,
      "sensor.dryer_last_response": [seen, { device_class: "timestamp" }],
    } as Parameters<typeof home>[0]);
  for (const [word, stage] of [["weightsensing", "sense"], ["wash", "wash"], ["rinse", "rinse"], ["spin", "spin"], ["drying", "dry"], ["cooling", "cool"], ["cleaningfilter", "run"]])
    assert.deepEqual(dryer("active", word), { stage, minutes: 25, part: 0.4 }, word);
  assert.equal(dryer("pause", "drying")?.stage, "pause");
  assert.equal(dryer("idle", "finish")?.stage, "done");
  assert.equal(dryer("idle", "idle")?.stage, "on");
  assert.equal(dryer("idle", "idle", "off")?.stage, "off");
  assert.equal(dryer("active", "drying", "on", "2026-12-30T11:40:00Z"), null, "silent for 20 minutes");
});

test("the link picker offers a plain sensor that tells the machine's state in words", () => {
  const sensor = (entity_id: string, state: string, attributes: object = {}) => isLaundrySensor({ entity_id, state, attributes } as HassEntity);
  assert.equal(sensor("sensor.washer_machine_state", "stop"), true, "no device_class");
  assert.equal(sensor("sensor.washer_machine_state", "unavailable"), true, "also while it cannot be reached");
  assert.equal(sensor("sensor.waschmaschine", "Schleudern"), true, "known by its word");
  assert.equal(sensor("sensor.printer", "printing", { device_class: "enum" }), true, "as before");
  assert.equal(sensor("sensor.washer_power_state", "380", { unit_of_measurement: "W", device_class: "power" }), false);
  assert.equal(sensor("sensor.washer_wifi_status", "connected"), false);
  assert.equal(sensor("sensor.washer_program", "Cotton wash"), false);
  assert.equal(sensor("sensor.greeting", "Good evening"), false);
  assert.equal(sensor("switch.washer_state", "on"), false);
});
