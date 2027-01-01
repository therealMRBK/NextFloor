import type { Building } from "../model.ts";
import { roomsOnly } from "../rooms-only.ts";

// Only the 3D view receives the reduced plan. Keep the full source for navigation and edits.
export class RoomView {
  private cached?: { source: Building; id: string; plan: Building };

  plan(source: Building, id: string | undefined, enabled: boolean, mode: string, outside: boolean, furnishing: boolean): Building {
    if (!enabled || !id || mode !== "view" || outside || furnishing) {
      this.cached = undefined;
      return source;
    }
    if (this.cached?.source !== source || this.cached.id !== id) {
      const plan = roomsOnly(source, [id]);
      this.cached = { source, id, plan: plan.floors.length ? plan : source };
    }
    return this.cached.plan;
  }
}
