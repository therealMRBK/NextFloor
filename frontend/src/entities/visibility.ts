// Visibility conditions: a piece of furniture that only shows while an entity is in a state (seasonal decoration
// behind an input_boolean, the Christmas tree in December, a tent while a calendar says "camping"). Pure functions;
// the 3D view leaves hidden pieces out of the scene.

import type { Building, Floor, Furniture } from "../model.ts";
import { roomViewSource, roomViewStairPieces, withRoomViewSource } from "../rooms-only.ts";
import type { HomeAssistant } from "../types.ts";
import { isUnavailable } from "./kinds.ts";

/** A visibility condition: the piece shows while `entity` is in `state` (null: while it is on), or the other way round. */
export interface ShowWhen {
  entity: string;
  /** The state to match (several separated by commas, compared without case); null = "on", "home", "open" or "true". */
  state?: string | null;
  /** Shown while the condition is NOT met. */
  invert?: boolean;
}

const ON = new Set(["on", "home", "open", "true", "active", "playing", "heat", "heating"]);

/** Whether a piece of furniture is shown now. Without a condition, or while its entity is missing or unavailable, it is shown. */
export function furnitureShown(hass: HomeAssistant | undefined, f: Pick<Furniture, "show_when">): boolean {
  const cond = f.show_when;
  if (!cond?.entity || !hass) return true;
  const st = hass.states[cond.entity];
  if (!st || isUnavailable(st)) return true;
  const state = String(st.state).toLowerCase();
  const want = (cond.state ?? "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  const met = want.length ? want.includes(state) : ON.has(state) || (Number.isFinite(Number(state)) && Number(state) > 0);
  return cond.invert ? !met : met;
}

/** Ids of the pieces hidden by their condition right now, sorted (a key that only changes when one appears or goes). */
export function hiddenFurniture(hass: HomeAssistant | undefined, b: Building): string[] {
  const out = new Set<string>();
  for (const floor of b.floors) for (const f of floor.furniture) if (!furnitureShown(hass, f)) out.add(f.id);
  // A room-only plan can still draw the stairs and holes from an omitted floor.
  for (const f of roomViewStairPieces(b)) if (!furnitureShown(hass, f)) out.add(f.id);
  return [...out].sort();
}

/** The building without the hidden pieces (the same object when nothing is hidden). */
export function withoutHidden(b: Building, hidden: readonly string[]): Building {
  if (!hidden.length) return b;
  const set = new Set(hidden);
  const filter = (floor: Floor): Floor => floor.furniture.some((f) => set.has(f.id))
    ? { ...floor, furniture: floor.furniture.filter((f) => !set.has(f.id)) }
    : floor;
  const source = b.floors[0] && roomViewSource(b.floors[0]);
  const sourceFloors = source?.floors.map(filter);
  return { ...b, floors: b.floors.map((floor) => {
    const filtered = filter(floor);
    const original = sourceFloors?.find((f) => f.id === floor.id);
    return sourceFloors && original ? withRoomViewSource(filtered, { floors: sourceFloors, floor: original }) : filtered;
  }) };
}

/** Lights that belong to a hidden piece and to no shown one: a pin of the same light must not shine for a lamp that is not there. */
export function hiddenLights(hass: HomeAssistant | undefined, b: Building, links: ReadonlyMap<string, { entity: string | null }> | null): Set<string> {
  const off = new Set<string>();
  const on = new Set<string>();
  for (const floor of b.floors)
    for (const f of floor.furniture) {
      const ids = [links?.get(f.id)?.entity ?? f.entity, ...(f.extra_lights ?? [])];
      for (const id of ids) if (id) (furnitureShown(hass, f) ? on : off).add(id);
    }
  for (const id of on) off.delete(id);
  return off;
}
