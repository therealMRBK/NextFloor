// A card for a few chosen rooms: the plan reduced to those rooms with what stands in them (their furniture, devices, doors and windows),
// no other rooms, no outdoor areas, no roof.

import { holePartInRoom } from "./geometry/holes.ts";
import { dot, norm, scale, sub } from "./geometry/vec2.ts";
import { floorWalls, locateOpening, openingHost, pointOnRoomEdge, wallsAcross } from "./geometry/walls.ts";
import { furnitureFootprint, openingStyle, pointInPolygon, roomOffset, signedArea, type Building, type Floor, type Furniture, type Opening, type Placement, type Room } from "./model.ts";
import { packItem } from "./packs.ts";

// The floor above a staircase can be shown without the floor containing the stair.
// The card and 3D viewer are separate bundles, so use a shared symbol to carry
// the original floors without including them in serialized plans.
const ROOM_VIEW_SOURCE = Symbol.for("nextfloor.room-view-source");
type RoomViewSource = { floors: readonly Floor[]; floor: Floor };
export const roomViewSource = (floor: Floor) => (floor as Floor & { [ROOM_VIEW_SOURCE]?: RoomViewSource })[ROOM_VIEW_SOURCE];
export const withRoomViewSource = (floor: Floor, source: RoomViewSource) => ({ ...floor, [ROOM_VIEW_SOURCE]: source });
const isStairContextPiece = (type: string): boolean => type === "stairs" || type === "stairwell" || !!packItem(type)?.hole;

/** Structural furniture may still be visible through a stair opening after its floor has been omitted. */
export function roomViewStairPieces(building: Building): Furniture[] {
  const source = building.floors[0] && roomViewSource(building.floors[0]);
  return source?.floors.flatMap((f) => f.furniture.filter((piece) => isStairContextPiece(piece.type))) ?? [];
}

/** Retain openings in a shared wall even when their owning room is hidden. */
function visibleOpenings(floor: Floor, rooms: Room[], freeWalls: ReadonlySet<string>, settings: Building["settings"]): Opening[] {
  const keep = new Set(rooms.map((r) => r.id));
  const walls = floorWalls(floor, settings);
  return floor.openings.flatMap((o): Opening[] => {
    // A free wall is the host even when room_id contains the wall ID.
    if (o.wall) return freeWalls.has(o.wall) ? [o] : [];
    const owned = keep.has(o.room_id);
    if (owned && o.type !== "door") return [o];
    const host = openingHost(o, floor.rooms, floor.walls ?? []);
    const hit = host && locateOpening(walls, o, host);
    // Removing a neighbour turns the shared wall into an exterior wall. Resolve
    // automatic door styles before that happens, whichever side remains visible.
    const opening = hit && o.type === "door" ? { ...o, style: openingStyle(o, hit.wall.exterior) } : o;
    if (owned) return [opening];
    if (!host || !hit) return [];
    const half = o.width / 2;
    const neighbours = [hit.wall, ...wallsAcross(walls, hit.wall, hit.s - half, hit.s + half).map((w) => w.wall)];
    const centre = pointOnRoomEdge(host.room, host.edge, o.offset);
    const hostDir = sub(host.room.points[(host.edge + 1) % host.room.points.length], host.room.points[host.edge]);
    const hostSide = Math.sign(signedArea(host.room.points));
    const candidates = neighbours.flatMap((wall) => wall.sources.filter((s) => keep.has(s.room_id)));
    for (const source of candidates) {
      const room = rooms.find((r) => r.id === source.room_id)!;
      const a = room.points[source.edge];
      const d = sub(room.points[(source.edge + 1) % room.points.length], a);
      const length = norm(d);
      if (length < 1e-6) continue;
      // Only a room on the other side of the wall shares this opening.
      const sameDirection = dot(hostDir, d) > 0;
      if (hostSide * Math.sign(signedArea(room.points)) * (sameDirection ? 1 : -1) > 0) continue;
      const offset = dot(sub(centre, a), scale(d, 1 / length));
      if (offset < source.t0 - 1e-6 || offset > source.t1 + 1e-6) continue;
      const level = roomOffset(host.room) - roomOffset(room);
      return [{ ...opening, room_id: room.id, edge: source.edge, offset, sill: o.sill + level,
        // Windows already reverse their drawing normal when swung out.
        swing: o.swing === "in" ? "out" : "in",
        hinge: o.type === "window" ? o.hinge : o.hinge === "left" ? "right" : "left" }];
    }
    return [];
  });
}

/** The building as the chosen rooms alone; floors without a chosen room are dropped. The ids that match no room are ignored. */
export function roomsOnly(building: Building, ids: readonly string[]): Building {
  const wanted = new Set(ids);
  const floors: Floor[] = [];
  for (const floor of building.floors) {
    const rooms: Room[] = floor.rooms.filter((r) => wanted.has(r.id));
    if (!rooms.length) continue;
    const inside = (x: number, z: number) => rooms.some((r) => r.points.length >= 3 && pointInPolygon([x, z], r.points));
    const walls = (floor.walls ?? []).filter((w) => inside((w.a[0] + w.b[0]) / 2, (w.a[1] + w.b[1]) / 2));
    const reduced: Floor = {
      ...floor,
      rooms,
      openings: visibleOpenings(floor, rooms, new Set(walls.map((w) => w.id)), building.settings),
      furniture: floor.furniture.filter((f: Furniture) =>
        isStairContextPiece(f.type)
          ? rooms.some((r) => r.points.length >= 3 && !!holePartInRoom(furnitureFootprint(f), r.points))
          : inside(f.x, f.z)),
      placements: floor.placements.filter((p: Placement) => inside(p.x, p.z)),
      walls,
      notes: floor.notes?.filter((note) => inside(note.x, note.z)),
      outdoor: [],
    };
    // Object spreads used by the live view must retain this symbol. JSON omits symbols.
    floors.push(withRoomViewSource(reduced, { floors: building.floors, floor }));
  }
  const roof = { ...building.settings.roof, type: "none" as const, sections: [], solar: [] };
  return { ...building, floors, settings: { ...building.settings, roof } };
}
