// The lights in the room panel: which ones are folded to a single line (kept in this browser) and in which order they stand
// (kept with the Home Assistant user, so it is the same on every device).

import type { HomeAssistant } from "../types.ts";

const FOLD_KEY = "nextfloor.lightFolds";
const ORDER_KEY = "nextfloor_light_order";

type Store = Pick<Storage, "getItem" | "setItem">;
/** Room id (or "outside") → its lights in the order the user gave them. */
export type LightOrders = Record<string, string[]>;

export function loadLightFolds(store: Store): Set<string> {
  try {
    const saved: unknown = JSON.parse(store.getItem(FOLD_KEY) ?? "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

export function saveLightFolds(store: Store, folds: ReadonlySet<string>): void {
  try {
    store.setItem(FOLD_KEY, JSON.stringify([...folds]));
  } catch {
    // no storage: the lights unfold again with the next visit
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

export async function loadLightOrders(hass: Pick<HomeAssistant, "callWS">): Promise<LightOrders> {
  const saved = await hass.callWS<{ value?: unknown } | null>({ type: "frontend/get_user_data", key: ORDER_KEY });
  const value = saved?.value;
  if (!value || typeof value !== "object") return {};
  return Object.fromEntries(Object.entries(value).filter((e): e is [string, string[]] => Array.isArray(e[1])));
}

/** Changes one room only: the stored orders are read again first, so another device's rooms are not written over. */
export async function saveLightOrder(hass: Pick<HomeAssistant, "callWS">, room: string, ids: string[]): Promise<void> {
  const value = { ...(await loadLightOrders(hass)), [room]: ids };
  await hass.callWS({ type: "frontend/set_user_data", key: ORDER_KEY, value });
}
