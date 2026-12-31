// A long press opens a menu under the finger while the finger is still down. The rest of that press must not reach the menu:
// on a touch screen the release can end in a click on the button that has just appeared there.

/** A browser sends the click right after the release; a later click is a new one. */
const CLICK_AFTER_RELEASE_MS = 700;

const CAPTURE = { capture: true };

/**
 * Swallows the click that ends the press of this one pointer. Everything else gets through: other fingers, keys, and a click without a
 * pointer (a screen reader or the keyboard activates a button). A press the browser interrupts ends without a click.
 */
export function swallowPressClick(target: EventTarget, pointerId: number): void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let released = false;
  const mine = (e: Event) => (e as PointerEvent).pointerId === pointerId;
  const click = (e: Event) => {
    const { pointerId: id, detail } = e as PointerEvent;
    // a browser whose clicks do not name their pointer: a click made by hand counts its presses in `detail`
    if (!released || detail === 0 || (id !== undefined && id !== pointerId)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    stop();
  };
  const up = (e: Event) => {
    if (!mine(e)) return;
    released = true;
    timer = setTimeout(stop, CLICK_AFTER_RELEASE_MS);
  };
  const cancel = (e: Event) => {
    if (mine(e)) stop();
  };
  // after the release the next press is a new one, by whichever finger; until then other fingers change nothing
  const down = (e: Event) => {
    if (released || mine(e)) stop();
  };
  const listeners = { click, pointerup: up, pointercancel: cancel, pointerdown: down };
  const stop = () => {
    clearTimeout(timer);
    for (const [type, listener] of Object.entries(listeners)) target.removeEventListener(type, listener, CAPTURE);
  };
  for (const [type, listener] of Object.entries(listeners)) target.addEventListener(type, listener, CAPTURE);
}
