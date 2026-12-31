import { reportedColor } from "../devices.ts";
import type { HassEntity } from "../types.ts";

const LIGHT_SYMBOL = "#fff";
const DARK_SYMBOL = "#1a1204";

/** Relative luminance (WCAG) of a colour with channels 0..255. */
export function luminance(rgb: number[]): number {
  const [r, g, b] = rgb.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * The icon of a light that is on, in the colour or white tone the light reports for the mode it is in, as the 3D view shows it: empty
 * without one, then the icon keeps the theme's warm tone. The symbol is light or dark, whichever stands out more.
 */
export function lightIconStyle(st: HassEntity): string {
  const rgb = reportedColor(st.attributes)?.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255));
  if (!rgb || rgb.length < 3 || !rgb.every(Number.isFinite)) return "";
  const l = luminance(rgb);
  const symbol = 1.05 / (l + 0.05) > (l + 0.05) / (luminance([26, 18, 4]) + 0.05) ? LIGHT_SYMBOL : DARK_SYMBOL;
  return `background:rgb(${rgb.join(",")});color:${symbol};box-shadow:0 0 14px rgba(${rgb.join(",")},0.55)`;
}
