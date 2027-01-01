import assert from "node:assert/strict";
import { mock, test } from "node:test";
import { noChange } from "lit";
import { type PartInfo, PartType, type PropertyPart } from "lit/directive.js";
import { kelvinText, pressKelvin, ReportedDirective, showKelvin } from "./kelvin-output.ts";

mock.timers.enable({ apis: ["setTimeout"] });
/** The moment after a release in which the browser would send the slider's change. */
const wait = () => mock.timers.tick(200);

const page = new EventTarget();
(globalThis as { window?: unknown }).window = page;

/** A slider with its number, and a render of what Home Assistant reports for both. Events reach the slider alone, as in a shadow root. */
function control(kelvin: number) {
  const slider = Object.assign(new EventTarget(), { value: String(kelvin), previousElementSibling: null, nextElementSibling: null as unknown });
  const output = { value: kelvinText(kelvin), previousElementSibling: slider };
  slider.nextElementSibling = output;
  slider.addEventListener("pointerdown", (e) => pressKelvin(e as PointerEvent));
  slider.addEventListener("input", showKelvin);
  const parts = [slider, output].map((element) => {
    const part = { type: PartType.PROPERTY, element, name: "value" };
    return { part: part as unknown as PropertyPart, directive: new ReportedDirective(part as unknown as PartInfo), element };
  });
  return {
    shows: () => [slider.value, output.value],
    move(to: number) {
      slider.value = String(to);
      slider.dispatchEvent(new Event("input"));
    },
    press: (pointerId = 1) => slider.dispatchEvent(Object.assign(new Event("pointerdown"), { pointerId, isPrimary: true })),
    on: (type: string) => slider.dispatchEvent(new Event(type)),
    report(now: number) {
      [String(now), kelvinText(now)].forEach((value, i) => {
        const result = parts[i].directive.update(parts[i].part, [value]);
        if (result !== noChange) parts[i].element.value = result as string;
      });
    },
  };
}

test("a light's colour temperature reads in whole kelvin, and nothing while it shows a colour", () => {
  assert.equal(kelvinText(2702.7), "2703 K");
  assert.equal(kelvinText(null), "");
  assert.equal(kelvinText(undefined), "");
});

const pointer = (type: string, pointerId = 1) => page.dispatchEvent(Object.assign(new Event(type), { pointerId }));

test("the number follows the slider, and a report meanwhile does not pull it away", () => {
  const c = control(2700);
  c.press();
  c.move(3150);
  assert.deepEqual(c.shows(), ["3150", "3150 K"]);
  c.report(2700);
  assert.deepEqual(c.shows(), ["3150", "3150 K"]);
});

test("another key or finger during a drag does not end it", () => {
  const c = control(2700);
  c.press();
  c.move(4600);
  c.on("keyup"); // Shift, let go while the mouse still holds the slider
  page.dispatchEvent(new Event("keyup"));
  c.on("blur");
  pointer("pointerup", 2);
  pointer("pointercancel", 2);
  c.report(2700);
  assert.deepEqual(c.shows(), ["4600", "4600 K"]);
  pointer("pointerup");
  wait();
  assert.deepEqual(c.shows(), ["2700", "2700 K"]);
});

test("after the slider's own change, slider and number take the reported value, also when it is the old one again", () => {
  const c = control(2700);
  c.move(2800);
  c.on("change");
  c.report(2700);
  assert.deepEqual(c.shows(), ["2700", "2700 K"]);
  c.press();
  c.move(2800);
  pointer("pointerup");
  assert.deepEqual(c.shows(), ["2800", "2800 K"], "the change still has to read the new value");
  c.on("change");
  wait();
  assert.deepEqual(c.shows(), ["2800", "2800 K"], "until the light reports");
  c.report(2800);
  assert.deepEqual(c.shows(), ["2800", "2800 K"]);
});

test("a move that ends without a change shows what was reported meanwhile", () => {
  for (const end of ["pointerup", "pointercancel"]) {
    const c = control(4200);
    c.press();
    c.move(5100);
    c.report(3000);
    c.move(4200);
    pointer(end);
    wait();
    assert.deepEqual(c.shows(), ["3000", "3000 K"], end);
    c.report(3500);
    assert.deepEqual(c.shows(), ["3500", "3500 K"], end);
  }
  for (const end of ["keyup", "blur"]) {
    const c = control(4200);
    c.move(5100);
    c.report(3000);
    c.on(end);
    wait();
    assert.deepEqual(c.shows(), ["3000", "3000 K"], end);
  }
});

test("a key that changes the slider while the mouse holds it does not end the drag", () => {
  const c = control(4200);
  c.press();
  c.move(5100);
  c.move(5150); // ArrowRight
  c.on("change");
  c.on("keyup");
  c.report(3000);
  wait();
  assert.deepEqual(c.shows(), ["5150", "5150 K"]);
  c.move(5300);
  pointer("pointerup");
  c.on("change");
  wait();
  assert.deepEqual(c.shows(), ["5300", "5300 K"]);
});

test("a new press right after a release is a move of its own", () => {
  const c = control(4200);
  c.press();
  c.move(5100);
  pointer("pointerup");
  c.press();
  c.move(4800);
  wait();
  assert.deepEqual(c.shows(), ["4800", "4800 K"]);
});
