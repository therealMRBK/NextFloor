// The number beside a colour temperature slider (room panel and quick menu).

/** What a light reports as its colour temperature; empty while it shows a colour. */
export const kelvinText = (kelvin: unknown): string => (typeof kelvin === "number" ? `${Math.round(kelvin)} K` : "");

/** While the slider moves, the <output> right after it follows; the light itself changes on release. */
export function showKelvin(e: Event): void {
  const slider = e.target as HTMLInputElement;
  // through `value`, as the template sets it: text put inside would remove lit's own markers
  (slider.nextElementSibling as HTMLOutputElement).value = kelvinText(Number(slider.value));
}
