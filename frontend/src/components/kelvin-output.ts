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
/** What Home Assistant reported last, for a slider and for its number. */
const latest = new WeakMap<EventTarget, string>();
/** Moves that are over, waiting for the slider's change. */
const settling = new WeakMap<EventTarget, ReturnType<typeof setTimeout>>();
/** The browser sends the change right after the release, or never: the slider stands where it stood before. */
const CHANGE_AFTER_RELEASE_MS = 100;

/** The move is over. Without a change nothing was sent to the light: both show what it reported meanwhile. */
function settle(slider: EventTarget): void {
  clearTimeout(settling.get(slider));
  if (!moving.has(slider)) return;
  settling.set(
    slider,
    setTimeout(() => {
      moving.delete(slider);
      for (const el of [slider, (slider as HTMLInputElement).nextElementSibling] as (HTMLInputElement | HTMLOutputElement | null)[]) {
        const value = el && latest.get(el);
        if (el && value !== undefined) el.value = value;
      }
    }, CHANGE_AFTER_RELEASE_MS),
  );
}

/** The slider is pressed: only the release of this pointer ends the move, wherever it happens. Other fingers and keys do not. */
export function pressKelvin(e: PointerEvent): void {
  if (!e.isPrimary) return;
  const slider = e.currentTarget as HTMLInputElement;
  const { pointerId } = e;
  clearTimeout(settling.get(slider));
  pressed.set(slider, pointerId);
  const release = (up: Event) => {
    if ((up as PointerEvent).pointerId !== pointerId) return;
    for (const type of ["pointerup", "pointercancel"]) window.removeEventListener(type, release, true);
    if (pressed.get(slider) !== pointerId) return;
    pressed.delete(slider);
    settle(slider);
  };
  for (const type of ["pointerup", "pointercancel"]) window.addEventListener(type, release, true);
}

/** The slider's own events (`change` does not leave the shadow root). While a pointer holds the slider none of them ends the move: a key can change it too. */
const ended = (e: Event) => {
  const slider = e.currentTarget!;
  if (pressed.has(slider)) return;
  if (e.type !== "change") return settle(slider);
  clearTimeout(settling.get(slider));
  moving.delete(slider);
};

/** While the slider moves, the <output> right after it follows; the light itself changes on release. */
export function showKelvin(e: Event): void {
  const slider = e.currentTarget as HTMLInputElement;
  // through `value`, as the template sets it: text put inside would remove lit's own markers
  (slider.nextElementSibling as HTMLOutputElement).value = kelvinText(Number(slider.value));
  clearTimeout(settling.get(slider));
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
    latest.set(el, value);
    if (moving.has(el) || (el.previousElementSibling && moving.has(el.previousElementSibling)) || el.value === value) return noChange;
    // forget what was set last: the page shows something else by now
    setCommittedValue(part as PropertyPart);
    return value;
  }
}
export const reported = directive(ReportedDirective);
