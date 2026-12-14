// Making and changing the things on a floor: furniture, devices, outdoor areas, free walls, floor openings and doors and windows.

import { autoPlace } from "../../../devices.ts";
import { mountBase } from "../../../packs.ts";
import { DEFAULT_STAIR } from "../../../geometry/stairs.ts";
import { openingHost } from "../../../geometry/walls.ts";
import {
  bounds,
  centroid,
  FURNITURE_SIZE,
  isLamp,
  AUTO_STYLES,
  OPENING_PRESETS,
  openingPreset,
  uid,
  type Building,
  type Floor,
  type FreeWall,
  type Furniture,
  type Opening,
  type OpeningPreset,
  type OutdoorArea,
  type Placement,
  type Room,
  type Vec2,
} from "../../../model.ts";
import { furnitureSize } from "../../../packs.ts";
import { alongHeading } from "./drags.ts";

const thousandths = (v: number) => Math.round(v * 1000) / 1000;
const quarterTurns = (degrees: number, by: number) => (((degrees + by) % 360) + 360) % 360;

// free walls, outdoor areas and floor openings

export function newFreeWall(a: Vec2, b: Vec2): FreeWall {
  return { id: uid("wall"), a: [thousandths(a[0]), thousandths(a[1])], b: [thousandths(b[0]), thousandths(b[1])], thickness: null };
}

/** Where a wall lies in relation to the line drawn: centred on it, or to its left / right (the line is then the wall's right / left face). */
export type WallSide = "center" | "left" | "right";

/** The end points of a wall drawn along a→b, moved sideways by half its thickness for "left" (to the left of the direction drawn) or "right". */
export function wallOnSide(a: Vec2, b: Vec2, thickness: number, side: WallSide): [Vec2, Vec2] {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (side === "center" || len < 1e-9) return [a, b];
  // left of a→b with x right and z down the screen
  const k = ((side === "left" ? 1 : -1) * thickness) / 2 / len;
  const n: Vec2 = [(b[1] - a[1]) * k, -(b[0] - a[0]) * k];
  return [[a[0] + n[0], a[1] + n[1]], [b[0] + n[0], b[1] + n[1]]];
}

/** The line a wall was drawn along: its middle, or the face it was drawn by (FreeWall.axis). */
export function wallAxisLine(wall: Pick<FreeWall, "a" | "b" | "thickness" | "axis">, interior: number): [Vec2, Vec2] {
  if (!wall.axis) return [wall.a, wall.b];
  // the wall lies to that side of the line, so the line lies to the other side of the middle
  return wallOnSide(wall.a, wall.b, wall.thickness ?? interior, wall.axis === "left" ? "right" : "left");
}

/** The middle of a wall whose drawn line runs from `a` to `b`: the inverse of wallAxisLine. */
export const wallFromAxis = (a: Vec2, b: Vec2, wall: Pick<FreeWall, "thickness" | "axis">, interior: number): [Vec2, Vec2] => wallOnSide(a, b, wall.thickness ?? interior, wall.axis ?? "center");

/** The far end of a free wall after its length was typed: the wall keeps its start and its direction. */
export function wallEndForLength(wall: FreeWall, length: number): Vec2 {
  const current = Math.hypot(wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]) || 1;
  const k = Math.max(0.1, length) / current;
  return [thousandths(wall.a[0] + (wall.b[0] - wall.a[0]) * k), thousandths(wall.a[1] + (wall.b[1] - wall.a[1]) * k)];
}

/** The far end of a free wall after its angle was typed (as `headingOf` counts it): the wall keeps its start and its length (#251). */
export const wallEndForAngle = (wall: FreeWall, deg: number): Vec2 => alongHeading(wall.a, Math.hypot(wall.b[0] - wall.a[0], wall.b[1] - wall.a[1]), deg);

/** A wall as high as the floor is stored as "no height of its own". */
export const wallHeightPatch = (height: number, floorHeight: number): { height: number | null } => ({ height: height >= floorHeight - 0.005 ? null : Math.max(0.05, height) });

/** A floor opening (stairwell, gallery) drawn as a rectangle: a hole in the floor of this level. */
export function newFloorOpening(lo: Vec2, hi: Vec2): Furniture {
  return { id: uid("hole"), type: "stairwell", x: thousandths((lo[0] + hi[0]) / 2), z: thousandths((lo[1] + hi[1]) / 2), w: thousandths(hi[0] - lo[0]), d: thousandths(hi[1] - lo[1]), h: 0.02, rotation: 0, variant: null };
}

export const newOutdoorArea = (points: readonly Vec2[]): OutdoorArea => ({ id: uid("outdoor"), type: "lawn", points: points.map(([x, z]) => [thousandths(x), thousandths(z)]) });

/** A new corner in the middle of an outdoor area's edge (edge i runs from corner i to the next), so that a rectangle can become any shape. */
export function insertOutdoorCorner(area: OutdoorArea, edge: number, at: Vec2): void {
  area.points.splice(edge + 1, 0, [thousandths(at[0]), thousandths(at[1])]);
}

/** Takes a corner away; an area keeps at least three. */
export function removeOutdoorCorner(area: OutdoorArea, index: number): boolean {
  if (area.points.length <= 3 || index < 0 || index >= area.points.length) return false;
  area.points.splice(index, 1);
  return true;
}

/** A fence line from a to b (#268): an outdoor fence of two points, drawn with the fence tool like a free wall. */
export const newFenceLine = (a: Vec2, b: Vec2): OutdoorArea => ({ ...newOutdoorArea([a, b]), type: "fence" });

export const copyOfOutdoorArea = (area: OutdoorArea): OutdoorArea => ({ ...area, id: uid("outdoor"), points: area.points.map(([x, z]) => [thousandths(x + 0.5), thousandths(z + 0.5)]) });

// furniture

/** A new piece of furniture of this type at `at`. Stairs reach up to the next floor above, or a little above the ceiling of the top one. */
export function newFurniture(type: string, doc: Building, floor: Floor, at: Vec2): Furniture {
  const [w, d, height] = furnitureSize(type);
  const above = doc.floors.filter((f) => f.elevation > floor.elevation).sort((p, q) => p.elevation - q.elevation)[0];
  const h = type === "stairs" ? thousandths(above ? above.elevation - floor.elevation : floor.height + 0.25) : height;
  const item: Furniture = { id: uid("furniture"), type, x: thousandths(at[0]), z: thousandths(at[1]), rotation: 0, w, d, h, variant: null };
  // new stairs are shaped stairs: shape, turn and steps are set in the form, and they open only the floor they need
  if (type === "stairs") item.stair = { ...DEFAULT_STAIR };
  return item;
}

/** A copy of a piece of furniture 30 cm to the south east. */
export const copyOfFurniture = (item: Furniture): Furniture => ({ ...structuredClone(item), id: uid("furniture"), x: thousandths(item.x + 0.3), z: thousandths(item.z + 0.3) });

export const turnedBy = (degrees: number, delta: number): number => quarterTurns(degrees, delta);

/** A vehicle that was placed as plain furniture becomes a parking spot holding it: presence and the car's live data live there. */
export function parkingSpotFor(vehicle: Furniture): Furniture {
  const [w, d, h] = furnitureSize("parking");
  return {
    id: uid("furniture"),
    type: "parking",
    x: vehicle.x,
    z: vehicle.z,
    rotation: vehicle.rotation,
    w: Math.max(w, thousandths(vehicle.w + 0.5)),
    d: Math.max(d, thousandths(vehicle.d + 0.4)),
    h,
    variant: null,
    vehicle: vehicle.type,
    ...(vehicle.name ? { name: vehicle.name } : {}),
  };
}

// devices

/** A piece of furniture of this type standing for a placed device, where its pin was. */
export function furnitureForDevice(placed: Placement, type: string): Furniture {
  const [w, d, h] = furnitureSize(type);
  return { id: uid("furniture"), type, x: placed.x, z: placed.z, rotation: placed.rotation ?? 0, w, d, h, variant: null, entity: placed.entity_id, name: placed.name ?? null, animations_enabled: placed.animations_enabled, effect_animations: structuredClone(placed.effect_animations), ...(placed.locked ? { locked: true } : {}) };
}

/** A plain device pin where a piece of furniture linked by hand stood. */
export const deviceForFurniture = (item: Furniture, entityId: string): Placement => ({ entity_id: entityId, x: item.x, z: item.z, y: null, rotation: item.rotation, animations_enabled: item.animations_enabled, effect_animations: structuredClone(item.effect_animations), ...(item.name ? { name: item.name } : {}) });

/** Takes a device off every floor, with the ceiling lamp that stands for it. */
export function removeDevice(doc: Building, entityId: string): void {
  for (const floor of doc.floors) {
    floor.placements = floor.placements.filter((p) => p.entity_id !== entityId);
    floor.furniture = floor.furniture.filter((m) => !(isLamp(m.type) && m.entity === entityId));
  }
}

/**
 * Puts entities into a room. One that was placed elsewhere moves here. Lights become ceiling lamps, which can be tapped directly in
 * 3D; everything else becomes a pin.
 */
export function placeInRoom(doc: Building, floor: Floor, room: Room, entityIds: readonly string[]): void {
  const moving = new Set(entityIds);
  for (const f of doc.floors) {
    f.placements = f.placements.filter((p) => !moving.has(p.entity_id));
    f.furniture = f.furniture.filter((m) => !(isLamp(m.type) && m.entity && moving.has(m.entity)));
  }
  const taken: Vec2[] = [...floor.placements.map((p): Vec2 => [p.x, p.z]), ...floor.furniture.filter((m) => isLamp(m.type)).map((m): Vec2 => [m.x, m.z])];
  for (const spot of autoPlace(room, entityIds, taken)) {
    if (!spot.entity_id.startsWith("light.")) {
      floor.placements.push(spot);
      continue;
    }
    const [w, d, h] = FURNITURE_SIZE.lamp_ceiling;
    floor.furniture.push({ id: uid("furniture"), type: "lamp_ceiling", x: spot.x, z: spot.z, rotation: 0, w, d, h, variant: null, entity: spot.entity_id, power: null });
  }
}

/** The middle of the room a point lies in, as a place for a device. */
export function roomCentre(room: Room): Vec2 {
  const [x, z] = centroid(room.points);
  return [thousandths(x), thousandths(z)];
}

// doors and windows

/** Where along an edge (from its start, in metres) an opening of this width sits when dropped at `along`, kept inside the edge. */
export function offsetOnEdge(edgeLength: number, along: number, width: number, grid: number, range?: readonly [number, number] | null): number {
  const half = Math.min(width, edgeLength) / 2;
  const snapped = grid > 0 ? Math.round(along / grid) * grid : along;
  // `range`: the offsets where the opening may reach over the edge's ends into walls in line with it (#184)
  const [lo, hi] = range && range[0] <= range[1] ? range : [half, edgeLength - half];
  return thousandths(Math.min(hi, Math.max(lo, snapped)));
}

/** A new opening of this kind on an edge: as wide as the preset, but never wider than the edge allows. */
export function newOpening(preset: OpeningPreset, host: { roomId: string; edge: number; wall?: string; length: number; offset(width: number): number }): Opening {
  const kind = OPENING_PRESETS[preset] as { type: Opening["type"]; leaves: 1 | 2; sill: number; height: number; width: number; style?: Opening["style"]; opens?: Opening["opens"] };
  const width = thousandths(Math.min(kind.width, Math.max(0.3, host.length - 0.1)));
  return {
    id: uid("opening"),
    room_id: host.roomId,
    edge: host.edge,
    ...(host.wall ? { wall: host.wall } : {}),
    offset: host.offset(width),
    width,
    type: kind.type,
    sill: kind.sill,
    height: kind.height,
    hinge: "left",
    leaves: kind.leaves,
    swing: "in",
    // the preset's own look (a glass wall; room and front doors stay automatic by their wall) and way of opening
    ...(kind.style && !AUTO_STYLES.has(kind.style) ? { style: kind.style } : {}),
    ...(kind.opens ? { opens: kind.opens } : {}),
    cover: null,
    contact: null,
    contact2: null,
    tilt: null,
  };
}

/** What changing an opening into another kind sets. It keeps its own width unless it already was of that kind's shape. */
export function openingKindPatch(opening: Opening, preset: OpeningPreset): Partial<Opening> {
  const kind = OPENING_PRESETS[preset] as { type: Opening["type"]; leaves: 1 | 2; sill: number; height: number; width: number; style?: Opening["style"]; opens?: Opening["opens"] };
  const widthChange = openingPreset(opening) === preset ? {} : { width: kind.width };
  // a triangular window (#219) is a plain single window: any other kind drops it
  const keep = preset === "window" && opening.shape === "triangle";
  return { type: kind.type, leaves: kind.leaves, sill: kind.sill, height: kind.height, style: kind.style ?? null, opens: kind.opens ?? null, shape: keep ? "triangle" : null, apex: keep ? (opening.apex ?? null) : null, ...widthChange };
}

/** The wall edge an opening sits on, as its two end points. */
export function edgeOf(opening: Opening, floor: Floor): [Vec2, Vec2] | null {
  const host = openingHost(opening, floor.rooms, floor.walls ?? []);
  if (!host) return null;
  return [host.room.points[host.edge], host.room.points[(host.edge + 1) % host.room.points.length]];
}

/** The outline of an outdoor area as a rectangle after its left, top, width or depth was typed. Sizes never get below 10 cm. */
export function outdoorRectangleAfter(area: OutdoorArea, field: "x" | "z" | "w" | "d", value: number): Vec2[] {
  const box = bounds(area.points);
  let { x0, z0, x1, z1 } = box;
  if (field === "x") [x0, x1] = [value, value + (x1 - x0)];
  else if (field === "z") [z0, z1] = [value, value + (z1 - z0)];
  else if (field === "w") x1 = x0 + Math.max(0.1, value);
  else z1 = z0 + Math.max(0.1, value);
  return [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => [thousandths(x), thousandths(z)] as Vec2);
}

/**
 * The furniture of a floor in the order the plan draws it: what stands higher is drawn later, so it lies on top and is the one a click
 * hits (a speaker on a desk, a lamp on a shelf – #105). Pieces at the same height keep their order.
 */
export function drawOrder(floor: Floor): Furniture[] {
  return floor.furniture
    .map((item, index) => ({ item, index, base: mountBase(floor, item) }))
    .sort((a, b) => a.base - b.base || a.index - b.index)
    .map((e) => e.item);
}

/** Every piece of furniture whose footprint (turned as it is) holds the point, the one drawn on top first (#288). */
export function furnitureAt(floor: Floor, p: Vec2): Furniture[] {
  return drawOrder(floor)
    .filter((f) => {
      const a = (f.rotation * Math.PI) / 180;
      const [dx, dz] = [p[0] - f.x, p[1] - f.z];
      return Math.abs(dx * Math.cos(a) + dz * Math.sin(a)) <= f.w / 2 && Math.abs(-dx * Math.sin(a) + dz * Math.cos(a)) <= f.d / 2;
    })
    .reverse();
}

/**
 * What a click that stayed put selects (#288): the piece below `before` when that was already selected and in the stack under the
 * pointer, and the click was on it again, with Alt, or at the spot of the last step; else null (the pressed piece stays selected).
 */
export function stepTarget(stack: readonly string[], before: string | null, pressed: string, alt: boolean, lastStep: Vec2 | null, at: Vec2): string | null {
  if (!before || stack.length < 2 || !stack.includes(before)) return null;
  const again = before === pressed || alt || (lastStep !== null && Math.hypot(at[0] - lastStep[0], at[1] - lastStep[1]) < 0.1);
  return again ? nextBelow(stack, before) : null;
}

/** The id after `current` in a stack of hits, wrapping round; the top one when `current` is not in it. */
export function nextBelow(ids: readonly string[], current: string | null): string {
  const i = current ? ids.indexOf(current) : -1;
  return ids[(i + 1) % ids.length];
}

/**
 * The free wall nearest to a press, within `reach` (screen units) of its line: found by geometry, not by what the browser says
 * was under the pointer. A wall lying over an outdoor area or a room is drawn above it, but the thin invisible grab line lost the
 * press to the area below (the lawn was selected instead of its fence); the closest wall wins.
 */
export function freeWallNear(walls: readonly Pick<FreeWall, "id" | "a" | "b">[], press: [number, number], toScreen: (p: Vec2) => [number, number], reach: number): string | null {
  let best: { id: string; d: number } | null = null;
  for (const w of walls) {
    const [a, b] = [toScreen(w.a), toScreen(w.b)];
    const l2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2;
    const t = l2 < 1e-9 ? 0 : Math.min(1, Math.max(0, ((press[0] - a[0]) * (b[0] - a[0]) + (press[1] - a[1]) * (b[1] - a[1])) / l2));
    const d = Math.hypot(press[0] - (a[0] + (b[0] - a[0]) * t), press[1] - (a[1] + (b[1] - a[1]) * t));
    if (d <= reach && (!best || d < best.d)) best = { id: w.id, d };
  }
  return best?.id ?? null;
}
