// Roof sections as the editor makes them: a section drawn on the plan, a copy, and the sections' list helpers.

import { sectionCorners } from "../../../roof/frame.ts";
import { uid, type Building, type RoofSection, type Vec2 } from "../../../model.ts";
import { polygonBox, wallTopUnder } from "../../../roof-sections.ts";
import { roofFaces, topFloor } from "../../../solar/faces.ts";
import { chimneyAsField, fieldSize, windowAsField } from "../../../solar/fields.ts";
import { DEG } from "../../../solar/vec.ts";

const thousandths = (v: number) => Math.round(v * 1000) / 1000;

/** The height of a canopy's eaves above the ground floor. */
const CANOPY_EAVE = 2.4;

/**
 * A section drawn as a rectangle on the plan. Over rooms of a lower floor (a garage) its eaves sit on those walls, over no room
 * (a terrace, a carport) it becomes a canopy: a flat pent roof on posts 2.4 m above the ground floor.
 */
export function sectionFromRectangle(doc: Building, lo: Vec2, hi: Vec2): RoofSection {
  const wallTop = wallTopUnder(doc, lo[0], lo[1], hi[0], hi[1]);
  const canopy = wallTop === null;
  const ground = Math.min(...doc.floors.map((f) => f.elevation));
  const eave = thousandths(wallTop ?? ground + CANOPY_EAVE);
  const pitch = canopy ? 6 : doc.settings.roof.pitch || 35;
  return {
    id: uid("roof"),
    x0: thousandths(lo[0]),
    z0: thousandths(lo[1]),
    x1: thousandths(hi[0]),
    z1: thousandths(hi[1]),
    shape: canopy ? "pent" : "gable",
    axis: hi[0] - lo[0] >= hi[1] - lo[1] ? "x" : "z",
    eave_a: eave,
    eave_b: eave,
    pitch_a: pitch,
    pitch_b: pitch,
    base: eave,
    overhang: canopy ? 0.15 : null,
    ...(canopy ? { open: true } : {}),
  };
}

/** A copy of a section, a metre to the south east, so that it can be told from the original. */
export function copyOfSection(section: RoofSection): RoofSection {
  const move = (v: number) => thousandths(v + 1);
  return { ...structuredClone(section), id: uid("roof"), x0: move(section.x0), x1: move(section.x1), z0: move(section.z0), z1: move(section.z1) };
}

/** A section, or the list's 1-based number of it (0 when it is not in the list). */
export const sectionNumber = (sections: readonly RoofSection[], id: string): number => sections.findIndex((s) => s.id === id) + 1;

/** The outline of a flat roof section: its own free shape, or the corners of its rectangle. */
export function roofOutline(s: RoofSection): Vec2[] {
  if (s.points && s.points.length >= 3) return s.points.map(([x, z]): Vec2 => [x, z]);
  if (s.rotation) return sectionCorners(s);
  return [[s.x0, s.z0], [s.x1, s.z0], [s.x1, s.z1], [s.x0, s.z1]];
}

/** A new corner in the middle of an edge of a flat roof: a rectangle becomes a free shape, and the section's box follows its points. */
export function insertRoofCorner(s: RoofSection, edge: number, at: Vec2): void {
  const points = roofOutline(s);
  points.splice(edge + 1, 0, [thousandths(at[0]), thousandths(at[1])]);
  s.points = points;
  Object.assign(s, polygonBox(points));
}

/** Takes a corner of a free flat roof away; a free shape keeps at least three. */
export function removeRoofCorner(s: RoofSection, index: number): boolean {
  if (!s.points || s.points.length <= 3 || index < 0 || index >= s.points.length) return false;
  s.points.splice(index, 1);
  Object.assign(s, polygonBox(s.points));
  return true;
}

/**
 * Turns a plain gable or flat roof (no sections yet) into one section "main" that is built exactly like the single roof (viewer/roof/single.ts),
 * so a second section can be added without losing it (D#133). Solar fields, roof windows and chimneys on main:a / main:top keep their place
 * as they are; side b of a section runs the other way along the eave, so those on main:b are mirrored in u (`u' = lu - u - width`, the
 * modules of a field mirrored with it). Does nothing for other roofs or when sections exist. Call it inside `host.change`.
 */
export function singleRoofAsSections(doc: Building): void {
  const roof = doc.settings.roof;
  const floor = topFloor(doc);
  if ((roof.type !== "gable" && roof.type !== "flat") || (roof.sections ?? []).length || !floor) return;
  const xs = floor.rooms.flatMap((r) => r.points.map((p) => p[0]));
  const zs = floor.rooms.flatMap((r) => r.points.map((p) => p[1]));
  const wall = doc.settings.wall_exterior;
  const [x0, x1, z0, z1] = [Math.min(...xs) - wall, Math.max(...xs) + wall, Math.min(...zs) - wall, Math.max(...zs) + wall];
  const top = floor.elevation + floor.height;
  const flat = roof.type === "flat";
  const longerAlongX = x1 - x0 >= z1 - z0;
  const eave = thousandths(flat ? top : top + roof.overhang * Math.tan(roof.pitch * DEG));
  const faceB = roofFaces(doc).find((f) => f.key === "main:b");
  const mirror = (item: { u: number }, width: number) => {
    if (faceB) item.u = thousandths(faceB.lu - item.u - width);
  };
  for (const w of roof.windows ?? []) if (w.face === "main:b") mirror(w, fieldSize(faceB!, windowAsField(w))[0]);
  for (const c of roof.chimneys ?? []) if (c.face === "main:b") mirror(c, fieldSize(faceB!, chimneyAsField(c, faceB))[0]);
  for (const f of roof.solar ?? []) {
    if (f.face !== "main:b") continue;
    mirror(f, fieldSize(faceB!, f)[0]);
    // the shorter rows sat to one side and the modules count from there: both turn round
    if (f.align === "right") f.align = "left";
    else if (f.layout && f.align !== "center") f.align = "right";
    if (f.skip?.length) {
      const counts = f.layout?.length ? f.layout : Array.from({ length: f.rows }, () => f.cols);
      f.skip = f.skip.map((cell) => {
        const [row, col] = cell.split(":").map(Number);
        return `${row}:${(counts[row] ?? f.cols) - 1 - col}`;
      });
    }
  }
  roof.type = "custom";
  roof.sections = [{
    id: "main",
    x0: thousandths(x0),
    z0: thousandths(z0),
    x1: thousandths(x1),
    z1: thousandths(z1),
    shape: flat ? "flat" : "gable",
    axis: (roof.ridge === "short" ? !longerAlongX : longerAlongX) ? "x" : "z",
    eave_a: eave,
    eave_b: eave,
    pitch_a: roof.pitch,
    pitch_b: roof.pitch,
    base: thousandths(top),
    overhang: null,
  }];
}
