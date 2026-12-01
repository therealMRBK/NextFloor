// What an item or a placed device looks like while it is on: its own colour and animation, for the 3D model and its pin.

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

/** Which half of an item a point belongs to, in the item's own frame: x across its width (mirrored items count from the other side), y up from its base. */
export function partOf(local: { x: number; y: number }, height: number): { side: "left" | "right"; level: "bottom" | "top" } {
  return { side: local.x < 0 ? "left" : "right", level: local.y < height * 0.5 ? "bottom" : "top" };
}
