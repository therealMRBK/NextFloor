// The number beside a colour temperature slider (room panel and quick menu), and what both show while Home Assistant catches up.

import { noChange } from "lit";
import { Directive, directive, type ElementPart, type PartInfo, PartType, type PropertyPart } from "lit/directive.js";
import { setCommittedValue } from "lit/directive-helpers.js";

/** What a light reports as its colour temperature; empty while it shows a colour. */
export const kelvinText = (kelvin: unknown): string => (typeof kelvin === "number" ? `${Math.round(kelvin)} K` : "");

/** Sliders a finger, the mouse or a key moves right now. */
const moving = new WeakSet<EventTarget>();
/** The finger or mouse that presses a slider. */
const pressed = new WeakMap<EventTarget, number>();

/** The slider is pressed: only the release of this pointer ends the move, wherever it happens. Other fingers and keys do not. */
export function pressKelvin(e: PointerEvent): void {
  if (!e.isPrimary) return;
  const slider = e.currentTarget as HTMLInputElement;
  const { pointerId } = e;
  pressed.set(slider, pointerId);
  const release = (up: Event) => {
    if ((up as PointerEvent).pointerId !== pointerId) return;
    for (const type of ["pointerup", "pointercancel"]) window.removeEventListener(type, release, true);
    if (pressed.get(slider) !== pointerId) return;
    pressed.delete(slider);
    moving.delete(slider);
  };
  for (const type of ["pointerup", "pointercancel"]) window.addEventListener(type, release, true);
}

/** The slider's own events: `change` always ends the move (it does not leave the shadow root), a key or losing the focus only a move by key. */
const ended = (e: Event) => {
  const slider = e.currentTarget!;
  if (e.type === "change" || !pressed.has(slider)) moving.delete(slider);
};

/** While the slider moves, the <output> right after it follows; the light itself changes on release. */
export function showKelvin(e: Event): void {
  const slider = e.currentTarget as HTMLInputElement;
  // through `value`, as the template sets it: text put inside would remove lit's own markers
  (slider.nextElementSibling as HTMLOutputElement).value = kelvinText(Number(slider.value));
  moving.add(slider);
  // the same listener again is no second one
  for (const type of ["change", "keyup", "blur"]) slider.addEventListener(type, ended);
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
