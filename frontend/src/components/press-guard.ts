// A long press opens a menu under the finger while the finger is still down. The rest of that press must not reach the menu:
// on a touch screen the release can end in a click on the button that has just appeared there.

/** A browser sends the click right after the release; a later click is a new one, e.g. from a screen reader. */
const CLICK_AFTER_RELEASE_MS = 700;

const CAPTURE = { capture: true };

/** Swallows the click that ends the press going on now. The next press or key counts again. */
export function swallowPressClick(target: EventTarget): void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const swallow = (e: Event) => {
    e.preventDefault();
    e.stopImmediatePropagation();
    stop();
  };
  const released = () => {
    clearTimeout(timer);
    timer = setTimeout(stop, CLICK_AFTER_RELEASE_MS);
  };
  const stop = () => {
    clearTimeout(timer);
    target.removeEventListener("click", swallow, CAPTURE);
    for (const type of ["pointerup", "pointercancel"]) target.removeEventListener(type, released, CAPTURE);
    for (const type of ["pointerdown", "keydown"]) target.removeEventListener(type, stop, CAPTURE);
  };
  target.addEventListener("click", swallow, CAPTURE);
  for (const type of ["pointerup", "pointercancel"]) target.addEventListener(type, released, CAPTURE);
  for (const type of ["pointerdown", "keydown"]) target.addEventListener(type, stop, CAPTURE);
}
