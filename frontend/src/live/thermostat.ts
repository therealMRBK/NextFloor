// What a wall thermostat in the plan shows on its display: read from its climate entity, for live-thermostats.ts to draw.

import { packItem } from "../packs.ts";
import type { Building } from "../model.ts";
import type { HassEntity, HomeAssistant } from "../types.ts";

export type Tone = "heat" | "cool" | "idle" | "plain";
export type ThermostatWord = "heating" | "cooling" | "drying" | "fan" | "defrosting" | "off" | "heat" | "cool" | "auto" | "dry" | "other" | "nodata";

export interface ThermostatFace {
  now: number | null;
  humidity: number | null;
  /** The target, or the two ends of a range. */
  targets: { value: number; tone: Tone }[];
  word: ThermostatWord;
  /** The name of a mode Home Assistant has no word for (word "other"). */
  mode?: string;
  tone: Tone;
  /** It heats or cools right now: the display glows. */
  running: boolean;
}

const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);

const RUNNING: Record<string, [ThermostatWord, Tone]> = {
  heating: ["heating", "heat"],
  preheating: ["heating", "heat"],
  cooling: ["cooling", "cool"],
  drying: ["drying", "cool"],
  defrosting: ["defrosting", "cool"],
  fan: ["fan", "idle"],
};
/** What a thermostat can do in a mode: anything else it reports there is left over from before. */
const HEATS = ["heating", "preheating", "defrosting", "fan"];
const COOLS = ["cooling", "drying", "fan"];
const DOES: Record<string, string[]> = { off: [], heat: HEATS, cool: COOLS, dry: COOLS, fan_only: ["fan"] };
const MODES: Record<string, ThermostatWord> = { off: "off", heat: "heat", cool: "cool", heat_cool: "auto", auto: "auto", dry: "dry", fan_only: "fan" };

export function thermostatFace(st: HassEntity | undefined): ThermostatFace {
  if (!st || st.state === "unavailable" || st.state === "unknown") return { now: null, humidity: null, targets: [], word: "nodata", tone: "idle", running: false };
  const a = st.attributes as Record<string, unknown>;
  const [now, one, low, high] = [a.current_temperature, a.temperature, a.target_temp_low, a.target_temp_high].map(num);
  const mode = st.state;
  const action = String(a.hvac_action);
  const run = !DOES[mode] || DOES[mode].includes(action) ? RUNNING[action] : undefined;
  const word = run?.[0] ?? MODES[mode] ?? "other";
  // the mode decides which targets count, the attributes of another mode may still be there
  const target = (value: number | null, tone: Tone): ThermostatFace["targets"] => (value === null ? [] : [{ value, tone }]);
  const range = low !== null && high !== null ? [...target(low, "heat"), ...target(high, "cool")] : [];
  let targets: ThermostatFace["targets"];
  if (mode === "off" || mode === "fan_only") targets = [];
  else if (mode === "heat") targets = target(one ?? low, "heat");
  else if (mode === "cool") targets = target(one ?? high, "cool");
  else if (mode === "heat_cool" && range.length) targets = range;
  else targets = one !== null ? target(one, "plain") : range;
  return { now, humidity: num(a.current_humidity), targets, word, ...(word === "other" ? { mode: mode.replace(/_/g, " ").toUpperCase() } : {}), tone: run?.[1] ?? "idle", running: !!run && run[1] !== "idle" };
}

export interface ThermostatInPlan {
  furnitureId: string;
  floorId: string;
  face: ThermostatFace;
}

/** Every item linked to a climate entity that can have a display: a pack's thermostat, or an own 3D model (its part called "Screen"). */
export function thermostatsInPlan(hass: HomeAssistant, building: Building, links: ReadonlyMap<string, { entity: string | null }> | null): ThermostatInPlan[] {
  if (!building.settings.thermostat_display) return [];
  return building.floors.flatMap((floor) =>
    floor.furniture.flatMap((f) => {
      const entity = links?.get(f.id)?.entity;
      if (!entity?.startsWith("climate.")) return [];
      const item = packItem(f.type);
      // a model that is still loading counts too: the viewer finds its display once it is there
      if (!f.mesh && !item?.mesh && !(item?.climate && item.parts.some((p) => p.screen))) return [];
      return [{ furnitureId: f.id, floorId: floor.id, face: thermostatFace(hass.states[entity]) }];
    }),
  );
}
