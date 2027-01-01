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
/** Lights round their tones and limits (they count in mireds): this close is the same tone. */
const SAME_TONE = 25;
/** Channels added up. 2700 K and 3000 K are 33 apart, and only the closer one is marked. */
const SAME_MIX = 16;

/**
 * The colour Home Assistant mixes for a colour temperature on a light that only has colours, and the light then reports: a copy of
 * `color_temperature_to_rgb` in homeassistant/util/color.py for the tones here (up to 6600 K).
 */
export function mixedWhite(kelvin: number): [number, number, number] {
  const t = kelvin / 100;
  const channel = (v: number) => Math.round(Math.min(255, Math.max(0, v)));
  return [255, channel(99.4708025861 * Math.log(t) - 161.1195681661), t <= 19 ? 0 : channel(138.5177312231 * Math.log(t - 10) - 305.0447927307)];
}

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
  // a light with extra white channels reports its white as dim as it shines: compare the hue at full strength, and allow for the coarser rounding
  const peak = rgb ? Math.max(...rgb) : 0;
  const offWhite = (k: number) => mixedWhite(k).reduce((sum, v, i) => sum + Math.abs(v - (rgb![i] * 255) / peak), 0);
  const slack = 255 / peak;
  const [nearest, next] = can.temp || !peak ? [] : EVERYDAY.map((k) => ({ k, off: offWhite(k) })).sort((x, y) => x.off - y.off);
  // very dim, the rounding hides which of the two it is: then neither is marked
  const mixed = nearest && nearest.off < SAME_MIX + slack && next.off - nearest.off > slack ? nearest.k : null;
  const kelvin = on && a.color_mode === "color_temp" && typeof a.color_temp_kelvin === "number" ? a.color_temp_kelvin : null;
  const min = (a.min_color_temp_kelvin as number | null | undefined) ?? 0;
  const max = (a.max_color_temp_kelvin as number | null | undefined) ?? Infinity;
  // a light with extra white channels but no colour temperature mode: Home Assistant mixes them within a white range it does not publish, and
  // needs the brightness for it. A tone outside, or a light that is off, would fail; sent as the colour of the tone it always works.
  const asColour = !can.temp && Array.isArray(a.supported_color_modes) && (a.supported_color_modes as unknown[]).includes("rgbww");
  const white = (k: number): RingDot => {
    const c = kelvinToRgb(k).map((v) => Math.round(v * 255));
    const active = can.temp ? kelvin !== null && Math.abs(kelvin - k) <= SAME_TONE : mixed === k;
    return { text: String(k), label: `${k} K`, swatch: `rgb(${c.join(",")})`, active, data: asColour ? { rgb_color: mixedWhite(k) } : { color_temp_kelvin: k } };
  };
  // a tone just outside the light's range becomes the limit itself, in what the dot says and sends; one further out is not offered
  const reachable = (k: number) => (can.temp ? Math.min(max, Math.max(min, k)) : k);
  const tones = (list: number[]) => list.filter((k) => Math.abs(reachable(k) - k) <= SAME_TONE).map((k) => white(reachable(k)));
  if (can.color) {
    const colors = COLORS.map((c): RingDot => ({ text: "", label: `RGB ${c.join(", ")}`, swatch: `rgb(${c.join(",")})`, active: kelvin === null && near(c, 45), data: { rgb_color: c } }));
    return [...tones(EVERYDAY), ...colors];
  }
  return can.temp ? tones(KELVINS) : [];
}
