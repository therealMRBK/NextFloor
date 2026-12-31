// The number beside a colour temperature slider (room panel and quick menu), and what both show while Home Assistant catches up.

import { noChange } from "lit";
import { Directive, directive, type ElementPart, type PartInfo, PartType, type PropertyPart } from "lit/directive.js";
import { setCommittedValue } from "lit/directive-helpers.js";

/** What a light reports as its colour temperature; empty while it shows a colour. */
export const kelvinText = (kelvin: unknown): string => (typeof kelvin === "number" ? `${Math.round(kelvin)} K` : "");

/** Sliders a finger, the mouse or a key moves right now. */
const moving = new WeakSet<Element>();
/** What ends a move: `change` alone would miss a slider that is put back where it was. */
const MOVE_ENDS = ["change", "pointerup", "pointercancel", "keyup", "blur"];

/** While the slider moves, the <output> right after it follows; the light itself changes on release. */
export function showKelvin(e: Event): void {
  const slider = e.target as HTMLInputElement;
  // through `value`, as the template sets it: text put inside would remove lit's own markers
  (slider.nextElementSibling as HTMLOutputElement).value = kelvinText(Number(slider.value));
  if (moving.has(slider)) return;
  moving.add(slider);
  const end = () => {
    moving.delete(slider);
    for (const type of MOVE_ENDS) window.removeEventListener(type, end, true);
  };
  for (const type of MOVE_ENDS) window.addEventListener(type, end, true);
}

/**
 * The reported value for the slider and its <output>. Moving the slider changes the page behind lit's back, so the value is compared
 * with what the page shows: a light that stays at 2700 K takes both back to 2700 K. Not while the slider moves, it would jump away.
 */
export class ReportedDirective extends Directive {
  constructor(info: PartInfo) {
    super(info);
    if (info.type !== PartType.PROPERTY) throw new Error("reported() sets a property");
  }
  render(value: string): unknown {
    return value;
  }
  override update(part: PropertyPart | ElementPart, [value]: [string]): unknown {
    const el = part.element as HTMLInputElement | HTMLOutputElement;
    if (moving.has(el) || (el.previousElementSibling && moving.has(el.previousElementSibling)) || el.value === value) return noChange;
    // forget what was set last: the page shows something else by now
    setCommittedValue(part as PropertyPart);
    return value;
  }
}
export const reported = directive(ReportedDirective);
