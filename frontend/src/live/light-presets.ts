// The preset buttons of a light in the room panel: the house's own list, or the built-in colours.

import { kelvinToRgb } from "../devices.ts";
import type { LightPreset } from "../model.ts";
import type { HassEntity } from "../types.ts";

/** Offered while the house has no list of its own (warm white first). */
const BUILT_IN: LightPreset[] = ["#ffb547", "#ffecd2", "#37e0ff", "#5b7cff", "#ff5fd2", "#78ff96"].map((color) => ({ id: color, color }));

/** The white range of a light with a colour temperature mode that names none. */
const HA_MIN_KELVIN = 2000;
const HA_MAX_KELVIN = 6535;
/** Lights round their limits (they count in mireds): this close is the same tone. */
const SAME_TONE = 25;
/** The three channels' differences added up: this close is the same colour. */
const SAME_COLOR = 45;

/** What a preset is; the editor and the room panel both ask here, so they agree. */
export const presetKind = (p: LightPreset): "color" | "kelvin" | "effect" => (p.kelvin !== undefined ? "kelvin" : p.effect !== undefined ? "effect" : "color");
/** An effect counts only once it has a name: until then the list is as if it were not there. */
export const presetReady = (p: LightPreset): boolean => !!(p.kelvin || p.color || p.effect?.trim());

export interface LightPresetButton {
  /** What the button says; empty for a colour, which shows itself. */
  text: string;
  /** Its name for screen readers and as a tooltip. */
  label: string;
  /** The CSS colour it shows; null for an effect. */
  swatch: string | null;
  /** The light shines like this now. */
  active: boolean;
  /** The data for `light.turn_on`. */
  data: Record<string, unknown>;
}

/** The buttons this light can carry out: colours on colour lights, white tones within its range, effects it lists itself. */
export function lightPresetButtons(st: HassEntity, own: readonly LightPreset[] | undefined): LightPresetButton[] {
  const a = st.attributes;
  const modes = (a.supported_color_modes as string[] | undefined) ?? [];
  const temp = modes.includes("color_temp");
  const color = modes.some((m) => ["hs", "rgb", "rgbw", "rgbww", "xy"].includes(m));
  const effects = Array.isArray(a.effect_list) ? (a.effect_list as unknown[]) : [];
  const lowest = a.min_color_temp_kelvin as number | null | undefined;
  const highest = a.max_color_temp_kelvin as number | null | undefined;
  // a light with warm and cold white channels but no colour temperature mode has a white range too. Home Assistant mixes the channels within
  // it, but does not publish it, and a tone outside gives channel values out of bounds. Sent as a colour, a tone stays in bounds with any range.
  const hidden = !temp && modes.includes("rgbww") && (lowest == null || highest == null);
  // on a light that only has colours Home Assistant mixes any tone from them
  const ranged = !hidden && (temp || modes.includes("rgbww"));
  const min = lowest ?? HA_MIN_KELVIN;
  const max = highest ?? HA_MAX_KELVIN;
  const ready = own?.filter(presetReady);
  const on = st.state === "on";
  // while an effect plays, only its own button is marked: many lights keep reporting the colour from before
  const still = on && (typeof a.effect !== "string" || /^(off|none|)$/i.test(a.effect));
  const white = a.color_mode === "color_temp";
  const shines = (rgb: number[]) => still && !white && Array.isArray(a.rgb_color) && rgb.reduce((sum, v, i) => sum + Math.abs(v - (a.rgb_color as number[])[i]), 0) < SAME_COLOR;
  return (ready?.length ? ready : BUILT_IN).flatMap((p): LightPresetButton[] => {
    const kind = presetKind(p);
    if (kind === "color") {
      const rgb = [1, 3, 5].map((i) => parseInt(p.color!.slice(i, i + 2), 16));
      return color ? [{ text: "", label: `rgb(${rgb.join(", ")})`, swatch: p.color!, active: shines(rgb), data: { rgb_color: rgb } }] : [];
    }
    if (kind === "kelvin") {
      // a tone just outside the range becomes the limit itself, in what the button says and sends; one further out is not offered
      const k = ranged ? Math.min(max, Math.max(min, p.kelvin!)) : p.kelvin!;
      const fits = ranged ? Math.abs(k - p.kelvin!) <= SAME_TONE : color;
      const rgb = kelvinToRgb(k).map((v) => Math.round(v * 255));
      const active = hidden ? shines(rgb) : still && white && Math.abs(Number(a.color_temp_kelvin) - k) <= SAME_TONE;
      return fits ? [{ text: `${k} K`, label: `${k} K`, swatch: `rgb(${rgb.join(", ")})`, active, data: hidden ? { rgb_color: rgb } : { color_temp_kelvin: k } }] : [];
    }
    return p.effect && effects.includes(p.effect) ? [{ text: p.effect, label: p.effect, swatch: null, active: on && a.effect === p.effect, data: { effect: p.effect } }] : [];
  });
}
