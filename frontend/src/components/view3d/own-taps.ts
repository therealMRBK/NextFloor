import type { Building, Floor, Furniture } from "../../model.ts";

/**
 * Items with their own tap, double tap or hold action keep what they show (their pin with its state, their glow);
 * only a tap runs the action. `pins` maps each such item's pins to the item, `bare` lists the
 * items without a pin of their own, which get a plain one to be found by.
 */
export function ownTaps(b: Building, markers: readonly { id: string; furnitureId?: string }[]): { pins: Map<string, string>; bare: { floor: Floor; item: Furniture }[] } {
  const items = b.floors.flatMap((floor) => floor.furniture.filter((f) => f.tap?.action || f.double_tap?.action || f.hold?.action).map((item) => ({ floor, item })));
  const tapped = new Set(items.map(({ item }) => item.id));
  const pins = new Map(markers.filter((m) => m.furnitureId && tapped.has(m.furnitureId)).map((m) => [m.id, m.furnitureId!]));
  const pinned = new Set(pins.values());
  // only a tap action needs a pin of its own: a plain pin with nothing to tap would be dead
  return { pins, bare: items.filter(({ item }) => item.tap?.action && !pinned.has(item.id)) };
}

/** The entity shown by an item's own action marker. */
export function tapStatusEntity(item: Furniture): string | null {
  if (!item.tap?.action) return null;
  if (item.tap.action === "more_info" && item.tap.target?.startsWith("cover.")) return item.tap.target;
  const target = item.tap.data?.entity_id;
  return typeof target === "string" ? target : item.entity ?? null;
}
