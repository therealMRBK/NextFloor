// The effects of the house's lights for the menu of a light preset, grouped by the lights that have them.

import { entityName } from "../../../devices.ts";
import type { HomeAssistant } from "../../../types.ts";

export interface EffectGroup {
  /** The names of the lights that share this list, A to Z. */
  lights: string[];
  /** Their effects, A to Z, spelled as the lights name them. */
  effects: string[];
}

/** Lights with the same effects (bulbs of one kind) share a group; the groups go by the name of their first light. */
export function effectGroups(hass: HomeAssistant | null | undefined): EffectGroup[] {
  const groups = new Map<string, EffectGroup>();
  for (const st of Object.values(hass?.states ?? {})) {
    if (!st.entity_id.startsWith("light.") || !Array.isArray(st.attributes.effect_list)) continue;
    const effects = [...new Set((st.attributes.effect_list as unknown[]).filter((e): e is string => typeof e === "string" && !!e.trim()))].sort((a, b) => a.localeCompare(b));
    if (!effects.length) continue;
    const key = JSON.stringify(effects);
    const group = groups.get(key) ?? { lights: [], effects };
    group.lights.push(entityName(hass!, st.entity_id));
    groups.set(key, group);
  }
  for (const g of groups.values()) g.lights.sort((a, b) => a.localeCompare(b));
  return [...groups.values()].sort((a, b) => a.lights[0].localeCompare(b.lights[0]));
}

/** A group's heading: its first lights, and how many more there are. */
export const groupLabel = (g: EffectGroup, most = 3): string => g.lights.slice(0, most).join(", ") + (g.lights.length > most ? ` +${g.lights.length - most}` : "");

/** Every light that has this effect, A to Z. */
export const lightsWith = (groups: readonly EffectGroup[], effect: string): string[] => groups.filter((g) => g.effects.includes(effect)).flatMap((g) => g.lights).sort((a, b) => a.localeCompare(b));
