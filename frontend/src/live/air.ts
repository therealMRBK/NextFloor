// Air that moves (#267): a running extractor, and an air conditioner that cools, heats or blows, show faint streaks in 3D.
import { placement } from "../viewer/furniture/packs.ts";
import { mountBase, packItem } from "../packs.ts";
import type { Building } from "../model.ts";
import type { FurnitureLinks } from "../entities/furniture-links.ts";
import type { HassEntity, HomeAssistant } from "../types.ts";

export interface AirFlow {
  /** Streak colour (r, g, b 0…255): blue cools, orange heats, white only blows. */
  color: [number, number, number];
  /** Strength 0…1 (a fan's speed, an A/C's fan mode): longer and brighter streaks. */
  level: number;
}

export interface AirSpot extends AirFlow {
  id: string;
  floorId: string;
  /** The vent (plan x, height y, plan z) and the way the air travels (unit vector). */
  x: number;
  y: number;
  z: number;
  dir: [number, number, number];
  /** The air is drawn in (an extractor) and ends at the vent, instead of leaving it. */
  inward: boolean;
  /** Width of the vent along the item's own x axis, and its turn: the streaks spread along it. */
  width: number;
  rotation: number;
}

const COOL: [number, number, number] = [90, 170, 255];
const WARM: [number, number, number] = [255, 140, 50];
const WHITE: [number, number, number] = [225, 235, 245];
const FAN_MODE: Record<string, number> = { low: 0.4, quiet: 0.3, medium: 0.7, mid: 0.7, high: 1, medium_low: 0.5, medium_high: 0.85, turbo: 1, top: 1 };

/** What a linked entity blows: a climate by its action (or its mode when it reports none), anything else that is on moves air at its speed. */
export function airFlow(st: HassEntity | undefined): AirFlow | null {
  if (!st || st.state === "off" || st.state === "unavailable" || st.state === "unknown") return null;
  const a = st.attributes;
  if (st.entity_id.startsWith("climate.")) {
    const act = typeof a.hvac_action === "string" ? a.hvac_action : { cool: "cooling", heat: "heating", heat_cool: "idle", fan_only: "fan" }[st.state] ?? "idle";
    const color = act === "cooling" ? COOL : act === "heating" ? WARM : act === "fan" ? WHITE : null;
    if (!color) return null; // idle, off and drying: no air
    const mode = typeof a.fan_mode === "string" ? a.fan_mode.toLowerCase() : "";
    return { color, level: FAN_MODE[mode] ?? 0.6 };
  }
  if (st.state !== "on") return null;
  const pct = typeof a.percentage === "number" ? a.percentage : 60;
  return pct > 0 ? { color: WHITE, level: Math.min(1, Math.max(0.2, pct / 100)) } : null;
}

/** The vents of pack items that move air (`air`) and run now, in plan coordinates. */
export function airInPlan(hass: HomeAssistant, building: Building, links: ReadonlyMap<string, FurnitureLinks> | null): AirSpot[] {
  const out: AirSpot[] = [];
  for (const floor of building.floors) {
    for (const f of floor.furniture) {
      const air = packItem(f.type)?.air;
      if (!air) continue;
      const e = f.entity === "none" ? null : (f.entity ?? links?.get(f.id)?.entity);
      const flow = e ? airFlow(hass.states[e]) : null;
      if (!flow) continue;
      const at = placement(f);
      const [ox, oz] = at(0, 0);
      const [fx, fz] = at(0, 1).map((v, i) => v - [ox, oz][i]);
      const base = mountBase(floor, f);
      const front = air === "up" ? 0 : f.d / 2;
      // up: drawn into a vent on the underside; down: leaves the front's lower edge angled to the floor; out: leaves the front sideways
      const dir: [number, number, number] = air === "up" ? [0, 1, 0] : air === "down" ? [fx * 0.5, -0.85, fz * 0.5] : [fx, 0, fz];
      out.push({ ...flow, id: f.id, floorId: floor.id, x: ox + fx * front, y: base + (air === "down" ? f.h * 0.2 : air === "up" ? 0 : f.h / 2), z: oz + fz * front, dir, inward: air === "up", width: f.w, rotation: f.rotation });
    }
  }
  return out;
}

/** The glow of a thermostat or radiator linked to a climate entity: orange while it heats (more the further below its target), blue while it cools. `heat`: no screen part, so the whole item glows. */
export function climateGlow(a: Record<string, unknown>, heat: boolean): { color: [number, number, number]; level: number; heat?: true } | null {
  if (a.hvac_action === "heating") {
    const gap = typeof a.temperature === "number" && typeof a.current_temperature === "number" ? a.temperature - a.current_temperature : 1;
    return { color: [1, 0.42, 0.1], level: Math.min(1, 0.45 + 0.25 * Math.max(0, gap)), heat: heat || undefined };
  }
  return a.hvac_action === "cooling" ? { color: [0.3, 0.6, 1], level: 0.7, heat: heat || undefined } : null;
}
