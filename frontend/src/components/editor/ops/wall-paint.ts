// Painting a wall some time after it was chosen: the plan may have changed while a photo was open.

import type { Building } from "../../../model.ts";

/** What a wall colour belongs to: the whole house (outside or inside), one floor's outside, or one room. */
export type PaintTarget = { house: "wall_paint_outside" | "wall_paint_inside" } | { floor: string } | { room: string };

/** The plan with that wall painted; null when the floor or room is gone by now. The plan passed in stays as it is. */
export function paintWall(building: Building, target: PaintTarget, color: string): Building | null {
  const next = structuredClone(building);
  if ("house" in target) next.settings[target.house] = color;
  else if ("floor" in target) {
    const floor = next.floors.find((f) => f.id === target.floor);
    if (!floor) return null;
    floor.wall_paint_outside = color;
  } else {
    const room = next.floors.flatMap((f) => f.rooms).find((x) => x.id === target.room);
    if (!room) return null;
    room.wall_paint = color;
  }
  return next;
}
