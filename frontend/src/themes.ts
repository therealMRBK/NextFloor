// Looks of the 3D view, shared by the main bundle (settings, stage background) and the 3D bundle.

import type { Building } from "./model.ts";

export type Theme = "neon" | "blueprint" | "day" | "own" | "real" | "nordic" | "warm_evening" | "minimal";

// the order is the shader's look number (neon 0 ... own 3, real 4, nordic 5, warm_evening 6, minimal 7): new looks go to the end
export const THEMES: Theme[] = ["neon", "blueprint", "day", "own", "real", "nordic", "warm_evening", "minimal"];

/** The colours of the own look ("#rrggbb" each; missing ones take the default), house-wide in the settings or a card's own (#82). */
export interface OwnLook {
  /** the darkest surfaces (floors, the ground) */
  dark?: string;
  /** the lightest surfaces (walls, furniture tops) */
  light?: string;
  lines?: string;
  background?: string;
  /** window panes and other glass (D#82); empty: the glass follows the surfaces like everything else */
  glass?: string;
}

export const OWN_LOOK_KEYS = ["dark", "light", "lines", "background", "glass"] as const;

/** The own look before anything is picked: warm greys with copper lines on a dark slate. */
export const OWN_LOOK_DEFAULT: Required<OwnLook> = { dark: "#2a2622", light: "#8c8378", lines: "#e0a060", background: "#1c1e22", glass: "" };

/** What a colour picker shows for a colour of the own look that is not set (the glass has no colour of its own until one is picked). */
export const ownLookShown = (key: (typeof OWN_LOOK_KEYS)[number]): string => OWN_LOOK_DEFAULT[key] || "#9fc4e0";

/** "#rrggbb" as 0..255 numbers; null for anything else. */
export function hexRgb(hex: string | null | undefined): [number, number, number] | null {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex?.trim() ?? "");
  if (!match) return null;
  const value = Number.parseInt(match[1], 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

/** The own look with every colour filled: the card's own over the house's over the default. Bad values are skipped. */
export function ownLook(...layers: (OwnLook | null | undefined)[]): Required<OwnLook> {
  const out = { ...OWN_LOOK_DEFAULT };
  for (const layer of layers) for (const key of OWN_LOOK_KEYS) if (hexRgb(layer?.[key])) out[key] = layer![key]!;
  return out;
}

/** A light stage needs dark lines drawn without glow and no neon ground grid: the day look, or an own look on a light background. */
export function lightStage(theme: Theme, own: OwnLook): boolean {
  if (theme === "day" || theme === "real" || theme === "nordic" || theme === "minimal") return true;
  if (theme !== "own") return false;
  const [r, g, b] = hexRgb(own.background) ?? [0, 0, 0];
  return 0.299 * r + 0.587 * g + 0.114 * b > 140;
}

/** The stage background of a look; the own look takes its background for the sky and a darker shade of it for the edges. */
export function stageFor(theme: Theme, own: OwnLook): { night: [number[], number[]]; day: [number[], number[]] } {
  if (theme !== "own") return STAGE[theme] ?? STAGE.neon;
  const sky = hexRgb(own.background) ?? hexRgb(OWN_LOOK_DEFAULT.background)!;
  const shade = (f: number) => sky.map((v) => Math.round(v * f));
  return { night: [shade(0.9), shade(0.62)], day: [sky, shade(0.72)] };
}

/** A look to pick: one of the looks, or "auto" – day while the sun is up, neon after sunset. */
export type Look = Theme | "auto";

export const LOOKS: Look[] = ["auto", ...THEMES];

/** The look to draw now: "auto" follows sun.sun (autoDay above the horizon, else autoNight). */
export function lookNow(look: Look | undefined, sunState: string | undefined, autoDay: Theme = "day", autoNight: Theme = "neon"): Theme {
  if (look !== "auto") return look ?? "neon";
  return sunState === "above_horizon" ? autoDay : autoNight;
}

/** Background of the 3D stage per look (sky in the middle, ground at the edges), night and day. */
export const STAGE: Record<Exclude<Theme, "own">, { night: [number[], number[]]; day: [number[], number[]] }> = {
  neon: {
    night: [
      [11, 17, 32],
      [7, 11, 20],
    ],
    day: [
      [26, 44, 78],
      [12, 20, 36],
    ],
  },
  blueprint: {
    night: [
      [26, 70, 130],
      [10, 38, 78],
    ],
    day: [
      [34, 86, 150],
      [14, 48, 96],
    ],
  },
  day: {
    night: [
      [214, 224, 238],
      [176, 190, 210],
    ],
    day: [
      [242, 246, 251],
      [205, 216, 230],
    ],
  },
  // the realistic look: a daylight sky that deepens towards dusk
  real: {
    night: [
      [92, 110, 142],
      [52, 64, 88],
    ],
    day: [
      [150, 190, 232],
      [214, 228, 240],
    ],
  },
  // Scandinavian daylight: warm off-white sky and soft sand horizon
  nordic: {
    night: [
      [196, 202, 212],
      [162, 170, 182],
    ],
    day: [
      [246, 243, 236],
      [220, 214, 202],
    ],
  },
  // Cozy warm evening: deep espresso/charcoal without harsh neon cyan
  warm_evening: {
    night: [
      [26, 22, 19],
      [14, 12, 10],
    ],
    day: [
      [44, 38, 32],
      [24, 20, 17],
    ],
  },
  // Architectural studio clay / maquette
  minimal: {
    night: [
      [182, 184, 188],
      [146, 148, 154],
    ],
    day: [
      [238, 236, 231],
      [210, 206, 198],
    ],
  },
};

/** Whether a wall paint is a colour ("#rrggbb"); anything else leaves the wall unpainted. */
export const isPaint = (v: unknown): v is string => typeof v === "string" && /^#?[0-9a-f]{6}$/i.test(v.trim());

/** Whether a wall in view shows a paint somebody set: of the whole building, or of a floor or a room there (`floorId` null: every floor is in view). */
const hasPaint = (b: Pick<Building, "settings" | "floors">, floorId: string | null): boolean =>
  isPaint(b.settings.wall_paint_outside) || isPaint(b.settings.wall_paint_inside) || b.floors.some((f) => (floorId === null || f.id === floorId) && (isPaint(f.wall_paint_outside) || f.rooms.some((r) => isPaint(r.wall_paint) && r.points.length >= 3)));

/**
 * How the 3D view beside the plan shows the house before anything is picked there. The glass walls of the neon look carry no
 * paint, so a house with painted walls starts solid and realistic: a colour shows while it is being chosen.
 * Only the floor shown (`floorId`) counts: a colour upstairs leaves the view of an unpainted ground floor as it is.
 * The roof and energy tools (`houseTool`) keep the glass house they are drawn on.
 */
export function editorLook(building: Pick<Building, "settings" | "floors"> | null | undefined, houseTool = false, floorId: string | null = null): { theme: Theme; solid: boolean; walls: "auto" | "cut" } {
  return building && !houseTool && hasPaint(building, floorId) ? { theme: "real", solid: true, walls: "auto" } : { theme: "neon", solid: false, walls: "cut" };
}
