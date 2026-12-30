// What a washing machine or a dryer does right now, read from the sensors of its device: the stage (sensing, wash, rinse, spin, drying,
// cooling), how far it is and how long it still takes. Every brand has its own words, so the words are matched, not the entity ids.

import type { HomeAssistant } from "../types.ts";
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

/** Sensors that hold a state or a stage in words (a chosen programme such as "cotton wash" is none). */
const STATE_NAME = /state|status|phase|stage|progress|operation|job|cycle/i;
const PERCENT_NAME = /progress|percent|complet|fortschritt/i;
const SEEN_NAME = /last_?seen|_seen$/i;
/** A machine that says it runs but was not heard for this long has lost its connection. */
const SILENT = 15 * 60_000;

/** The first match wins: "weight_sensing" is no wash, "rinse_spin" is a rinse. */
const WORDS: [RegExp, LaundryStage | "idle"][] = [
  [/paus/, "pause"],
  [/finish|complete|^done|^end|program_ended|fertig|beendet/, "done"],
  [/not_running|^(off|idle|none|stop|stopped|standby|inactive|ready|aus|bereit|programmed|waiting_to_start)$/, "idle"],
  [/sens|weigh|detect/, "sense"],
  [/rins|spül|spuel/, "rinse"],
  [/spin|schleuder/, "spin"],
  [/cool|abkühl/, "cool"],
  [/dry|trock/, "dry"],
  [/wash|wasch|soak/, "wash"],
  [/^(on|active|in_use|läuft)$|^run/, "run"],
];

const stageOf = (word: string) => WORDS.find(([match]) => match.test(word.trim().toLowerCase().replace(/[\s-]+/g, "_")))?.[1] ?? null;

/** The machine's stage from the entity it is linked to and its device's other sensors; null when none of them can be reached. */
export function laundryNow(hass: HomeAssistant, entity: string, running = false, now = Date.now()): LaundryNow | null {
  const ids = [...new Set([entity, ...deviceSiblings(hass, entity)])];
  const states = ids.map((id) => hass.states[id]).filter((st) => st && !isUnavailable(st) && st.state !== "");
  const said = new Set<LaundryStage | "idle">();
  let part: number | null = null;
  let seen = NaN;
  let power: string | null = null;
  for (const st of states) {
    const id = st.entity_id;
    if (id.startsWith("sensor.")) {
      const value = Number(st.state);
      if (st.attributes.unit_of_measurement === "%" && PERCENT_NAME.test(id) && Number.isFinite(value)) part = Math.min(1, Math.max(0, value / 100));
      else if (st.attributes.device_class === "timestamp" && SEEN_NAME.test(id)) seen = Date.parse(st.state);
      else if (STATE_NAME.test(id) || id === entity) {
        const stage = stageOf(st.state);
        if (stage) said.add(stage);
      }
    } else if (/^(switch|binary_sensor)\./.test(id) && (id === entity || /power/i.test(id))) power = st.state;
  }
  if (!said.size && power === null && !running) return null;
  const stage = [...said].find((s): s is LaundryStage => !["idle", "run", "pause", "done"].includes(s));
  const runs = said.has("run") || (!!stage && !said.has("idle")) || (running && !said.has("idle") && !said.has("done"));
  if (said.has("pause") || (runs && !said.has("done"))) {
    if (now - seen > SILENT) return null;
    return { stage: said.has("pause") ? "pause" : (stage ?? "run"), minutes: remainingMinutes(hass, ids, now), part };
  }
  if (said.has("done")) return { stage: "done", minutes: null, part: 1 };
  return { stage: power === "off" ? "off" : "on", minutes: null, part: null };
}
