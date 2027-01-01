// The round markers for devices that float over the 3D view: an icon, a state text, a power reading and a caption. They are plain
// buttons, so they can be tapped, held (details) and reached with the keyboard.

/** What a pin needs to know of the viewer, and what it tells it. */
export interface PinHooks {
  /** Furnishing is on: a press starts dragging the device instead of acting on it. */
  furnishing(): boolean;
  /** The device was pressed while furnishing; the controls see the pointer as well and start the drag. */
  pressedWhileFurnishing(entityId: string): void;
  selectWhileFurnishing(entityId: string): void;
  /** The pin's centre relative to the viewer, in pixels. */
  centre(pin: HTMLElement): { x: number; y: number };
  tap(entityId: string, x: number, y: number): void;
  /** `pointerId` is the finger or mouse that holds the pin, null from the keyboard. */
  hold(entityId: string, x: number, y: number, pointerId: number | null): void;
}

/** The reading written inside a pin: the power when there is one (1 W or more), else the temperature (#289). */
export function pinReadout(d: { power?: number | null; powerText?: string; tempText?: string; text?: string }): string {
  if (d.power !== null && d.power !== undefined && d.power >= 1) return d.powerText ?? `${Math.round(d.power)} W`;
  return d.tempText ?? "";
}

/** The temperature badge is redundant when the visible state already includes that same reading. */
export function pinTemperatureInText(d: { text: string; power?: number | null; tempText?: string }): boolean {
  const reading = d.tempText;
  if (!reading || (d.power ?? 0) >= 1) return false;
  return d.text.split(" · ").some((part) =>
    part === reading || part === `🌡 ${reading}` || part.startsWith(`${reading} → `) ||
    part === `${reading} 🔥` || part === `${reading} ❄️`);
}

/** State text and the power badge share one pin; keep the reading in the badge. */
export function pinStateText(d: { text: string; power?: number | null; look?: string }, readout: string): string {
  if (!readout || (d.power ?? 0) < 1 || d.look === "pill") return d.text;
  return d.text.split(" · ").filter((part) => part !== readout).join(" · ");
}

/** How long a press must last to count as a hold. */
export const HOLD_MS = 500;

const part = (klass: string) => Object.assign(document.createElement("span"), { className: klass });

export function createDevicePin(entityId: string, hooks: PinHooks): HTMLButtonElement {
  const pin = Object.assign(document.createElement("button"), { className: "nf-dev" });
  pin.dataset.entity = entityId;
  pin.append(part("nf-dev-icon"), part("nf-dev-text"), part("nf-dev-watt"), part("nf-dev-extra"), part("nf-dev-name"));

  let holdTimer: ReturnType<typeof setTimeout> | undefined;
  let wasHeld = false;
  /** The finger or mouse that presses the pin. */
  let presser: number | null = null;
  const reportAt = (report: (id: string, x: number, y: number) => void) => {
    const { x, y } = hooks.centre(pin);
    report(entityId, x, y);
  };
  const release = (e: PointerEvent) => {
    if (e.pointerId !== presser) return;
    presser = null;
    clearTimeout(holdTimer);
  };

  pin.addEventListener("pointerdown", (e) => {
    if (hooks.furnishing()) return hooks.pressedWhileFurnishing(entityId);
    e.stopPropagation();
    // a second finger changes nothing about the press of the first
    if (presser !== null && presser !== e.pointerId) return;
    presser = e.pointerId;
    wasHeld = false;
    clearTimeout(holdTimer);
    // as in the view itself: the right or middle button, Shift and Ctrl never make a hold
    if (e.button !== 0 || e.shiftKey || e.ctrlKey) return;
    holdTimer = setTimeout(() => {
      wasHeld = true;
      reportAt((id, x, y) => hooks.hold(id, x, y, e.pointerId));
    }, HOLD_MS);
  });
  for (const ending of ["pointerleave", "pointercancel", "pointerup"] as const) pin.addEventListener(ending, release);
  pin.addEventListener("contextmenu", (e) => e.preventDefault());
  pin.addEventListener("click", (e) => {
    e.stopPropagation();
    if (hooks.furnishing()) return hooks.selectWhileFurnishing(entityId);
    if (!wasHeld) reportAt(hooks.tap);
  });
  // from the keyboard Enter acts like a tap, and Shift+Enter or the context-menu key opens the details
  pin.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" && e.shiftKey) || e.key === "ContextMenu") {
      e.preventDefault();
      const { x, y } = hooks.centre(pin);
      hooks.hold(entityId, x, y, null);
    }
  });
  return pin;
}
