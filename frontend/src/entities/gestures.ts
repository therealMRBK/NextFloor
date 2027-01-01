import type { HomeAssistant } from "../types.ts";
import type { OwnGesture } from "../model.ts";
import { toggleEntity } from "../markers.ts";
import { DOUBLE_TAP_MS } from "./double-tap.ts";
import { runButton } from "./misc.ts";

// A single tap on a piece with a double tap action waits DOUBLE_TAP_MS for a second one; without such an action it runs at once.

/** Runs the own action of a tap, double tap or hold: toggle the piece's entity, nothing, or one of the own button actions. Returns whether something ran. */
export function runGesture(hass: HomeAssistant, from: HTMLElement, gesture: OwnGesture, entity?: string | null): boolean {
  if (gesture.action === "none") return false;
  if (gesture.action === "toggle") {
    if (entity) void toggleEntity(hass, entity);
    return !!entity;
  }
  return runButton(hass, from, gesture, entity);
}

/** Tells a single tap from a double one: `tap` runs at once without a double action, else after the wait unless a second tap on the same piece comes. */
export function tapGate(wait = DOUBLE_TAP_MS) {
  let pending: { id: string; timer: ReturnType<typeof setTimeout>; single: () => void } | null = null;
  const cancel = () => {
    if (pending) clearTimeout(pending.timer);
    pending = null;
  };
  return {
    cancel,
    tap(id: string, hasDouble: boolean, single: () => void, double: () => void): void {
      if (pending?.id === id) {
        cancel();
        return double();
      }
      // a tap waiting on another piece is not lost: it runs now
      const before = pending;
      cancel();
      before?.single();
      if (!hasDouble) return single();
      pending = {
        id,
        single,
        timer: setTimeout(() => {
          pending = null;
          single();
        }, wait),
      };
    },
  };
}
