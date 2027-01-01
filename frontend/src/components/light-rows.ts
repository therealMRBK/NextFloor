// The lights in the room panel: which ones are folded to a single line (kept in this browser) and in which order they stand
// (kept with the Home Assistant user, so it is the same on every device). Lights of a group stand under it, tucked away until the group is opened.

import type { HomeAssistant } from "../types.ts";

const FOLD_KEY = "nextfloor.lightFolds";
const GROUP_KEY = "nextfloor.lightGroups";
const ORDER_KEY = "nextfloor_light_order";

/** The key a room's order is kept under; null = the lights outside. Every room has a key of its own, so two devices that sort different rooms do not write over each other. */
export const orderKey = (room: string | null): string => (room === null ? `${ORDER_KEY}:outside` : `${ORDER_KEY}:room:${room}`);

type Store = Pick<Storage, "getItem" | "setItem">;
/** Order key → the lights in the order the user gave them; undefined when they have none. A Map, as a room may be called "constructor". */
export type LightOrders = ReadonlyMap<string, readonly string[] | undefined>;

export const loadLightFolds = (store: Store): Set<string> => loadSet(store, FOLD_KEY);
export const saveLightFolds = (store: Store, folds: ReadonlySet<string>): void => saveSet(store, FOLD_KEY, folds);
/** The groups whose lights are shown (this browser). */
export const loadOpenGroups = (store: Store): Set<string> => loadSet(store, GROUP_KEY);
export const saveOpenGroups = (store: Store, open: ReadonlySet<string>): void => saveSet(store, GROUP_KEY, open);

function loadSet(store: Store, key: string): Set<string> {
  try {
    const saved: unknown = JSON.parse(store.getItem(key) ?? "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function saveSet(store: Store, key: string, ids: ReadonlySet<string>): void {
  try {
    store.setItem(key, JSON.stringify([...ids]));
  } catch {
    // no storage: the lights stand as designed again with the next visit
  }
}

/** The lights in the user's order; lights the order does not know follow in their usual one. */
export function orderLights<T extends { entity_id: string }>(lights: readonly T[], order: readonly string[] | undefined): T[] {
  if (!order?.length) return [...lights];
  const at = (light: T) => {
    const i = order.indexOf(light.entity_id);
    return i < 0 ? order.length : i;
  };
  return [...lights].sort((a, b) => at(a) - at(b));
}

/** The lights by the group they stand under; null = the ones that stand on their own. In several groups, a light stands under the smallest. */
export function groupLights<T extends { entity_id: string; attributes: Record<string, unknown> }>(lights: readonly T[]): Map<string | null, T[]> {
  const size = (g: T) => (g.attributes.entity_id as unknown[]).length;
  const groups = lights.filter((l) => Array.isArray(l.attributes.entity_id)).sort((a, b) => size(a) - size(b));
  const above = new Map(lights.map((l) => [l.entity_id, groups.find((g) => g !== l && (g.attributes.entity_id as unknown[]).includes(l.entity_id))?.entity_id]));
  // groups that hold each other stand on their own, or none of them would be shown
  const circular = (id: string) => {
    const seen = new Set<string>();
    for (let up = above.get(id); up && !seen.has(up); up = above.get(up)) {
      if (up === id) return true;
      seen.add(up);
    }
    return false;
  };
  const out = new Map<string | null, T[]>([[null, []]]);
  for (const l of lights) {
    const under = circular(l.entity_id) ? null : (above.get(l.entity_id) ?? null);
    out.set(under, [...(out.get(under) ?? []), l]);
  }
  return out;
}

/** The order to keep after the shown lights were put in a new one: lights that are hidden or gone just now stay where they are. */
export function mergeOrder(known: readonly string[] | undefined, all: readonly string[], shown: readonly string[]): string[] {
  const base = [...new Set([...(known ?? []), ...all, ...shown])];
  const moved = new Set(shown);
  let next = 0;
  return base.map((id) => (moved.has(id) ? shown[next++] : id));
}

/** A copy of the list with one entry moved to another place. */
export function moveEntry<T>(list: readonly T[], from: number, to: number): T[] {
  const out = [...list];
  out.splice(to, 0, ...out.splice(from, 1));
  return out;
}

/** Where a row dragged by `dy` pixels lands: it takes a neighbour's place once its edge passes that one's middle. */
export function dropIndex(rows: readonly { top: number; height: number }[], from: number, dy: number): number {
  const top = rows[from].top + dy;
  const bottom = top + rows[from].height;
  let to = from;
  for (let i = from + 1; i < rows.length; i++) if (bottom > rows[i].top + rows[i].height / 2) to = i;
  for (let i = from - 1; i >= 0; i--) if (top < rows[i].top + rows[i].height / 2) to = i;
  return to;
}

type CallWS = Pick<HomeAssistant, "callWS">;

export async function loadLightOrder(hass: CallWS, key: string): Promise<string[] | undefined> {
  const saved = await hass.callWS<{ value?: unknown } | null>({ type: "frontend/get_user_data", key });
  return Array.isArray(saved?.value) ? saved.value.filter((id): id is string => typeof id === "string") : undefined;
}

/** The last write for each key. */
const writes = new Map<string, Promise<unknown>>();

/** Stores a room's order, after the writes before it: of several quick moves the last one is stored last. */
export function saveLightOrder(hass: CallWS, key: string, value: string[]): Promise<unknown> {
  const write = (writes.get(key) ?? Promise.resolve()).catch(() => undefined).then(() => hass.callWS({ type: "frontend/set_user_data", key, value }));
  writes.set(key, write);
  return write;
}
