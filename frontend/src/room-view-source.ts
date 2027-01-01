import type { Floor } from "./model.ts";

// The floor above a staircase can be shown without the floor containing the stair.
// The card and 3D viewer are separate bundles, so use a shared symbol to carry
// the original floors without including them in serialized plans.
const ROOM_VIEW_SOURCE = Symbol.for("nextfloor.room-view-source");
type RoomViewSource = { floors: readonly Floor[]; floor: Floor };
export const roomViewSource = (floor: Pick<Floor, "rooms">) => (floor as Floor & { [ROOM_VIEW_SOURCE]?: RoomViewSource })[ROOM_VIEW_SOURCE];
export const withRoomViewSource = (floor: Floor, source: RoomViewSource) => ({ ...floor, [ROOM_VIEW_SOURCE]: source });
