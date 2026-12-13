// The roof as the viewer draws it: either one roof over the top floor, or roof sections at their own heights. Drawn in the
// house view only; the viewer lifts it and fades it out when the camera zooms in.

import { Color } from "three";
import type { Building } from "../../model.ts";
import { pushChimneys, pushRoofWindows, pushSolar, type RoofWindowState } from "./fittings.ts";
import { ROOF_TOP } from "./palette.ts";
import { buildSections } from "./sections.ts";
import { buildSingleRoof } from "./single.ts";
import type { RoofGeometry } from "./types.ts";

/** The roof in parts per floor; each part moves with its floor when the floors are pulled apart. */
export function buildRoof(b: Building, windows: ReadonlyMap<string, RoofWindowState> = new Map(), color?: string | null): RoofGeometry[] {
  const roof = b.settings.roof;
  const single = roof?.type === "custom" ? null : buildSingleRoof(b);
  const parts = roof?.type === "custom" ? buildSections(b, roof.sections ?? [], roof.overhang) : single ? [single] : [];
  pushSolar(b, parts);
  pushRoofWindows(b, parts, windows);
  pushChimneys(b, parts);
  // a roof colour (#317): the top faces of the covering take it; chimneys, panels and windows keep their own
  if (color) {
    const [from, to] = [new Color(ROOF_TOP), new Color(color)];
    for (const { solid: { c } } of parts) for (let i = 0; i < c.length; i += 3) if (c[i] === from.r && c[i + 1] === from.g && c[i + 2] === from.b) [c[i], c[i + 1], c[i + 2]] = [to.r, to.g, to.b];
  }
  return parts;
}
