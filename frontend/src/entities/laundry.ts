// What a washing machine or a dryer does right now, read from the sensors of its device: the stage (sensing, wash, rinse, spin, drying,
// cooling), how far it is and how long it still takes. Every brand has its own words, so the words are matched, not the entity ids.

import type { HassEntity, HomeAssistant } from "../types.ts";
import { deviceSiblings, remainingMinutes } from "./household.ts";
import { isUnavailable } from "./kinds.ts";

export type LaundryStage = "off" | "on" | "run" | "sense" | "wash" | "rinse" | "spin" | "dry" | "cool" | "pause" | "done";

export interface LaundryNow {
  stage: LaundryStage;
  /** Minutes left, null when the machine does not say. */
  minutes: number | null;
  /** How much of the programme is done, 0 … 1 (null: unknown). */
  part: number | null;
}

/** Sensors that hold a state or a stage in words. */
const STATE_NAME = /state|status|phase|stage|progress|operation|job/i;
/** Of those, the ones that tell the step inside a programme; the others tell what the machine as a whole does. */
const STEP_NAME = /job|phase|stage|sub_?state|progress/i;
/** The sensors that name the machine's state most plainly. */
const MACHINE_NAME = /machine|operation|appliance|current_stat/i;
/** A chosen programme ("cotton wash", "wash and dry") is no stage. */
const PROGRAM_NAME = /program|course|cycle|mode/i;
/** States of something else on the same device. */
const OTHER_NAME = /remote|wi_?fi|connect|network|update|lock|door|filter|energy|error|alarm/i;
const PERCENT_NAME = /progress|percent|complet|fortschritt/i;
const SEEN_NAME = /last_?(seen|response|contact)|_seen$/i;
/** A machine that says it runs but was not heard for this long has lost its connection. */
const SILENT = 15 * 60_000;

type Word = LaundryStage | "idle";

/** Whether a programme is under way: then the time left, and whether the machine is still heard, change with the clock alone. */
export const underway = (now: LaundryNow | null): boolean => !!now && !["off", "on", "done"].includes(now.stage);

/** The first match wins: "weight_sensing" is no wash, "rinse_spin" is a rinse, "delay_wash" still waits. */
const WORDS: [RegExp, Word][] = [
  [/paus|hold|interrupt|action_?required/, "pause"],
  [/^(finish|complete|done|end)|_ended|_complete|fertig|beendet/, "done"],
  [/not_running|delay|reserved|ready|waiting|^(idle|none|stop|stopped|standby|inactive|initial|sleep|abort(ing|ed)|error|failure|bereit|programmed)$/, "idle"],
  [/^(power_?off|off|aus)$/, "off"],
  [/sens|weigh|detect|detergent_amount/, "sense"],
  [/rins|spül|spuel/, "rinse"],
  [/spin|schleuder/, "spin"],
  [/cool|abkühl/, "cool"],
  [/dry|trock|dehumid/, "dry"],
  [/wash|wasch|soak/, "wash"],
  [/^(on|power_?on|an)$/, "on"],
  [/^(active|in_use|läuft)$|^run|wrinkle|crease|refresh|steam|sanit|drain|care|freez|frozen|thaw/, "run"],
];

/** "BSH.Common.EnumType.OperationState.Run" and "Run" are the same word. */
const wordOf = (state: string): Word | null => {
  const word = state.split(".").pop()!.trim().toLowerCase().replace(/[\s-]+/g, "_");
  return WORDS.find(([match]) => match.test(word))?.[1] ?? null;
};

/** A sensor that tells in words what a machine does, also one that does not list its states (no `device_class: enum`), so it can be chosen as a link. */
export function isLaundrySensor(st: HassEntity | undefined): boolean {
  if (!st?.entity_id.startsWith("sensor.")) return false;
  const a = st.attributes;
  if (a.device_class === "enum") return true;
  if (a.device_class || a.unit_of_measurement || a.state_class) return false;
  return (STATE_NAME.test(st.entity_id) && !OTHER_NAME.test(st.entity_id)) || (!PROGRAM_NAME.test(st.entity_id) && !isUnavailable(st) && wordOf(st.state) !== null);
}

/** Words that name a step of the programme. */
const isStep = (word: Word | null | undefined): word is LaundryStage => !!word && !["idle", "off", "on", "run", "pause", "done"].includes(word);

/**
 * The machine's stage from the entity it is linked to and its device's other sensors; null when none of them can be reached. What the
 * machine as a whole does decides first: a step left over from the last programme neither makes a machine run nor ends one that runs.
 */
export function laundryNow(hass: HomeAssistant, entity: string, running = false, now = Date.now()): LaundryNow | null {
  const ids = [...new Set([entity, ...deviceSiblings(hass, entity)])];
  const states = ids.map((id) => hass.states[id]).filter((st) => st && !isUnavailable(st) && st.state !== "");
  const machine: [number, Word][] = [];
  let step: Word | null = null;
  let part: number | null = null;
  let seen = NaN;
  let power: string | null = null;
  for (const st of states) {
    const id = st.entity_id;
    if (id.startsWith("sensor.")) {
      const value = Number(st.state);
      if (st.attributes.unit_of_measurement === "%" && PERCENT_NAME.test(id) && Number.isFinite(value)) part = Math.min(1, Math.max(0, value / 100));
      else if (st.attributes.device_class === "timestamp" && SEEN_NAME.test(id)) seen = Date.parse(st.state);
      else if (id === entity || (STATE_NAME.test(id) && !OTHER_NAME.test(id))) {
        const word = wordOf(st.state);
        if (!word || (isStep(word) && PROGRAM_NAME.test(id) && !/phase|stage|stat/i.test(id))) continue;
        // a second sensor that says "none" does not take back what the first one said
        if (STEP_NAME.test(id)) step = isStep(step) || (step && (word === "idle" || word === "off")) ? step : word;
        else machine.push([id === entity ? 0 : MACHINE_NAME.test(id) ? 1 : 2, word]);
      }
    } else if (id.startsWith("binary_sensor.") && st.attributes.device_class === "running") machine.push([1, st.state === "on" ? "run" : "idle"]);
    else if (/^(switch|binary_sensor)\./.test(id) && (/power(_?state)?$/i.test(id) || (id === entity && /^(undefined|power|plug|outlet|switch)$/.test(String(st.attributes.device_class))))) power = st.state;
  }
  let whole = machine.sort((a, b) => a[0] - b[0])[0]?.[1] ?? null;
  if (!whole && !step && power === null && !running) return null;
  // switched off is off, whatever the last programme or a power reading that comes late still says
  if (power === "off" || whole === "off" || (!whole && step === "off" && !running)) return { stage: "off", minutes: null, part: null };
  // a machine that only says "on" runs unless its step says otherwise; without a word about the whole the step decides
  if (whole === "on") whole = step === "idle" || step === "off" || step === "done" ? "idle" : "run";
  whole ??= step ?? (running ? "run" : "idle");
  if (whole === "done" || (whole === "idle" && step === "done")) return { stage: "done", minutes: null, part: 1 };
  if (whole === "idle") return { stage: "on", minutes: null, part: null };
  if (now - seen > SILENT) return null;
  return { stage: whole === "run" && isStep(step) ? step : whole, minutes: remainingMinutes(hass, ids, now), part };
}
