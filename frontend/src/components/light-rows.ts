// The lights in the room panel: which ones are folded to a single line (kept in this browser) and in which order they stand
// (kept with the Home Assistant user, so it is the same on every device).

import type { HomeAssistant } from "../types.ts";

const FOLD_KEY = "nextfloor.lightFolds";
const ORDER_KEY = "nextfloor_light_order";

/** The key a room's order is kept under; null = the lights outside. Every room has a key of its own, so two devices that sort different rooms do not write over each other. */
export const orderKey = (room: string | null): string => (room === null ? `${ORDER_KEY}:outside` : `${ORDER_KEY}:room:${room}`);

type Store = Pick<Storage, "getItem" | "setItem">;
/** Order key → the lights in the order the user gave them; undefined when they have none. A Map, as a room may be called "constructor". */
export type LightOrders = ReadonlyMap<string, readonly string[] | undefined>;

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

type CallWS = Pick<HomeAssistant, "callWS">;

export async function loadLightOrder(hass: CallWS, key: string): Promise<string[] | undefined> {
  const saved = await hass.callWS<{ value?: unknown } | null>({ type: "frontend/get_user_data", key });
  return Array.isArray(saved?.value) ? saved.value.filter((id): id is string => typeof id === "string") : undefined;
}

/** The write that is under way for each key, and the order that waits behind it. */
const writing = new Map<string, { next: string[] | null; done: Promise<void> }>();

/** Stores a room's order. One write at a time: of several quick moves the last one is stored last, and those it overtakes are skipped. */
export function saveLightOrder(hass: CallWS, key: string, ids: string[]): Promise<void> {
  const busy = writing.get(key);
  if (busy) {
    busy.next = ids;
    return busy.done;
  }
  const job: { next: string[] | null; done: Promise<void> } = { next: ids, done: Promise.resolve() };
  const run = async () => {
    try {
      while (job.next) {
        const value = job.next;
        job.next = null;
        try {
          await hass.callWS({ type: "frontend/set_user_data", key, value });
        } catch (e) {
          // a newer order still gets its turn; only when none waits the failure is the result
          if (!job.next) throw e;
        }
      }
    } finally {
      writing.delete(key);
    }
  };
  writing.set(key, job);
  job.done = run();
  return job.done;
}
