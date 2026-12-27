// The preset buttons of a light in the room panel: the house's own list, or the built-in colours.

import { kelvinToRgb } from "../devices.ts";
import type { LightPreset } from "../model.ts";
import type { HassEntity } from "../types.ts";

/** Offered while the house has no list of its own (warm white first). */
const BUILT_IN: LightPreset[] = ["#ffb547", "#ffecd2", "#37e0ff", "#5b7cff", "#ff5fd2", "#78ff96"].map((color) => ({ id: color, color }));

export interface LightPresetButton {
  /** What the button says; empty for a colour, which shows itself. */
  text: string;
  /** Its name for screen readers and as a tooltip. */
  label: string;
  /** The CSS colour it shows; null for an effect. */
  swatch: string | null;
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
  const min = (a.min_color_temp_kelvin as number | undefined) ?? 2200;
  const max = (a.max_color_temp_kelvin as number | undefined) ?? 6500;
  return (own?.length ? own : BUILT_IN).flatMap((p): LightPresetButton[] => {
    if (p.color) {
      const rgb = [1, 3, 5].map((i) => parseInt(p.color!.slice(i, i + 2), 16));
      return color ? [{ text: "", label: `rgb(${rgb.join(", ")})`, swatch: p.color, data: { rgb_color: rgb } }] : [];
    }
    if (p.kelvin) {
      // Home Assistant mixes a white tone itself on a light that only has colours
      const fits = temp ? p.kelvin >= min && p.kelvin <= max : color;
      const rgb = kelvinToRgb(p.kelvin).map((v) => Math.round(v * 255));
      return fits ? [{ text: `${p.kelvin} K`, label: `${p.kelvin} K`, swatch: `rgb(${rgb.join(", ")})`, data: { color_temp_kelvin: p.kelvin } }] : [];
    }
    return p.effect && effects.includes(p.effect) ? [{ text: p.effect, label: p.effect, swatch: null, data: { effect: p.effect } }] : [];
  });
}
