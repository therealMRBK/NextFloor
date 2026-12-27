/**
 * The icon of a light that is on, in the colour the light reports (also for a colour temperature): empty without one, then the icon keeps
 * the theme's warm tone. The symbol turns light on a dark colour.
 */
export function lightIconStyle(rgb: unknown): string {
  if (!Array.isArray(rgb) || rgb.length < 3 || !rgb.slice(0, 3).every((v) => typeof v === "number" && Number.isFinite(v))) return "";
  const [r, g, b] = rgb.map((v: number) => Math.round(Math.min(255, Math.max(0, v))));
  const dark = 0.299 * r + 0.587 * g + 0.114 * b < 128;
  return `background:rgb(${r},${g},${b});color:${dark ? "#fff" : "#1a1204"};box-shadow:0 0 14px rgba(${r},${g},${b},0.55)`;
}
