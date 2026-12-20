import type { OpeningInfo } from "../build.ts";
import type { GeoBuffer } from "../geo.ts";
import type { Fold, Frame } from "./primitives.ts";
import type { OpeningState } from "./types.ts";

/** Everything the builders of one opening need. */
export interface Ctx {
  info: OpeningInfo;
  state: OpeningState;
  frame: Frame;
  /** The middle between the room face and the outer face of the wall (in n). */
  mid: number;
  /** Highlighted while closed (and a sensor knows), instead of while open. */
  markClosed: boolean;
  fold: Fold;
  frames: GeoBuffer;
  glass: GeoBuffer;
  blinds: GeoBuffer;
  garage: GeoBuffer;
  /** For a piece of a pane over several edges: whether it is the first or the last one, which carry the jambs. */
  first: boolean;
  last: boolean;
  /**
   * How far the glass runs past each end of the piece, in metres, to meet the next piece of the pane:
   * `[at its start, at its end]`. The glass sits in the middle of the wall, and two walls at an angle have
   * two different middles, so the ends would otherwise stand a few centimetres apart and leave a slot.
   */
  over: [number, number];
  /** The door colour as a paint code for tile.y of its frame and leaf (see paintTile), 0 for none (#264). */
  paint: number;
}
