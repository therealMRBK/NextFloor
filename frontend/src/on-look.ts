// What an item or a placed device looks like while it is on: its own colour and animation, for the 3D model and its pin.

import type { ScreenState } from "./viewer/scene/types.ts";

/** The warm amber an item glows in while it is on, when no colour of its own is set. */
export const ON_AMBER: [number, number, number] = [1, 0.71, 0.28];

/** A colour like "#3b82f6" as 0…1 channels; null when there is none or it is no colour. */
export function hexColor(hex: string | null | undefined): [number, number, number] | null {
  const m = hex ? /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex) : null;
  return m ? [parseInt(m[1], 16) / 255, parseInt(m[2], 16) / 255, parseInt(m[3], 16) / 255] : null;
}

/** The animations a pin can run itself (a plugin's animation only moves the 3D glow). */
const PIN_EFFECTS = new Set(["pulse", "flicker", "rainbow"]);

export function pinEffect(effect: string | null | undefined): string | undefined {
  return effect && PIN_EFFECTS.has(effect) ? effect : undefined;
}

/** A dark colour needs light text on it (relative luminance, sRGB channels taken as they are). */
export function isDarkColor(c: readonly [number, number, number]): boolean {
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] < 0.42;
}

/** How strongly the tint adds to the item's own colours: enough to tell it is on, little enough to keep its shape readable. */
export const TINT_STRENGTH = 0.5;

/** One breath of the "pulse" on a tinted item, in seconds: from its own colours up to the full tint and back. */
export const TINT_PULSE_SECONDS = 3.2;

/**
 * How much of the tint shows now while a tinted item pulses: 0 (the item in its own colours) … 1 (fully tinted), a soft
 * rise and fall. Unlike a lamp's pulse, which only dims a little, the tint goes away completely in between.
 */
export function tintPulse(seconds: number): number {
  return (1 - Math.cos((2 * Math.PI * seconds) / TINT_PULSE_SECONDS)) / 2;
}

/**
 * An item with a state while it is on: the glowing plate on its top (a half of it with two entities), as always; with one
 * entity and a colour or effect of its own, the whole item is tinted. Two entities keep the plate: a bed's mattress and
 * frame span both halves, so a tint by half would stripe it.
 */
export function stateLook(f: { on_color?: string | null; on_effect?: string | null }, faces: NonNullable<ScreenState["faces"]>): ScreenState | null {
  if (!faces.length) return null;
  const tint = faces[0].part === "all" && !!(f.on_color || f.on_effect);
  return { color: faces[0].color, level: faces[0].level, faces, ...(tint ? { tint } : {}), ...(f.on_effect ? { effect: f.on_effect } : {}) };
}
