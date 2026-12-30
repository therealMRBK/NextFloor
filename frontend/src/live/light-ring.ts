// The dots around the power button of a light's quick menu: white tones by their Kelvin number, then colours, by what the light can do.

import { kelvinToRgb } from "../devices.ts";
import type { HassEntity } from "../types.ts";

const COLORS: [number, number, number][] = [
  [55, 224, 255],
  [91, 124, 255],
  [190, 90, 255],
  [255, 95, 210],
  [255, 70, 70],
  [120, 255, 150],
];
/** Beside the colours there is room for the two everyday white tones; a light with white tones alone gets the whole range. */
const EVERYDAY = [2700, 3000];
const KELVINS = [2200, 2700, 3200, 4000, 5000, 6500];

export interface RingDot {
  /** The Kelvin number on a white tone; empty on a colour. */
  text: string;
  label: string;
  swatch: string;
  /** The light shines like this now. */
  active: boolean;
  /** The data for `light.turn_on`. */
  data: Record<string, unknown>;
}

export function lightRing(st: HassEntity, can: { color: boolean; temp: boolean }): RingDot[] {
  const a = st.attributes as Record<string, unknown>;
  const on = st.state === "on";
  const rgb = on && Array.isArray(a.rgb_color) ? (a.rgb_color as number[]) : null;
  const near = (c: number[], within: number) => !!rgb && c.reduce((sum, v, i) => sum + Math.abs(v - rgb[i]), 0) < within;
  const kelvin = on && a.color_mode === "color_temp" && typeof a.color_temp_kelvin === "number" ? a.color_temp_kelvin : null;
  const min = (a.min_color_temp_kelvin as number | undefined) ?? 0;
  const max = (a.max_color_temp_kelvin as number | undefined) ?? Infinity;
  const white = (k: number): RingDot => {
    const c = kelvinToRgb(k).map((v) => Math.round(v * 255));
    // Home Assistant mixes a white tone itself on a light that only has colours; some report rounded limits, so a little slack
    const active = can.temp ? kelvin !== null && Math.abs(kelvin - k) <= 25 : near(c, 12);
    return { text: String(k), label: `${k} K`, swatch: `rgb(${c.join(",")})`, active, data: { color_temp_kelvin: k } };
  };
  const tones = (list: number[]) => list.filter((k) => !can.temp || (k >= min - 25 && k <= max + 25)).map(white);
  if (can.color) {
    const colors = COLORS.map((c): RingDot => ({ text: "", label: `RGB ${c.join(", ")}`, swatch: `rgb(${c.join(",")})`, active: kelvin === null && near(c, 45), data: { rgb_color: c } }));
    return [...tones(EVERYDAY), ...colors];
  }
  return can.temp ? tones(KELVINS) : [];
}
