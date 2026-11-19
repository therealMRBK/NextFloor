// Underfloor heating: a room names the thermostat, valve or switch of its floor heating – a larger room one per heating circuit – and
// its floor glows warm in 3D while any of them heats.

import type { Room } from "../model.ts";
import type { HassEntity } from "../types.ts";

type FloorHeating = Pick<Room, "floor_heating" | "floor_heating_more">;

/** How many further circuits a room keeps besides `floor_heating` (the same limit as in schema.py). */
export const FLOOR_HEATING_MORE_MAX = 12;

const real = (id: string | null | undefined): id is string => typeof id === "string" && !!id && id !== "none";

/** All entities of a room's floor heating: the first one and the further circuits, without blanks, "none" or repeats. */
export function floorHeatingEntities(room: FloorHeating): string[] {
  return [...new Set([room.floor_heating, ...(room.floor_heating_more ?? [])].filter(real))];
}

/** Whether one entity of a floor heating heats: a thermostat while it is heating, a valve while open, a switch while on. */
export function floorHeatingActive(st: HassEntity | undefined): boolean {
  if (!st) return false;
  return st.entity_id.startsWith("climate.") ? st.attributes.hvac_action === "heating" : st.state === "on" || st.state === "open";
}

/** Whether a room's floor glows: any entity of its floor heating heats. */
export function floorHeats(states: Readonly<Record<string, HassEntity | undefined>>, room: FloorHeating): boolean {
  return floorHeatingEntities(room).some((id) => floorHeatingActive(states[id]));
}

/**
 * The stored fields for the entities picked in the editor, in order: the first in `floor_heating`, the rest in `floor_heating_more`
 * (left out when there are none, so a room with one heating circuit is stored exactly as before). "none" or an empty slot drops out.
 */
export function floorHeatingFields(ids: readonly (string | null)[]): { floor_heating: string | null; floor_heating_more: string[] | undefined } {
  const [first = null, ...more] = [...new Set(ids.filter(real))];
  return { floor_heating: first, floor_heating_more: more.length ? more.slice(0, FLOOR_HEATING_MORE_MAX) : undefined };
}
