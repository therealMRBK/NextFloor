import assert from "node:assert/strict";
import { test } from "node:test";
import { noChange } from "lit";
import { type PartInfo, PartType, type PropertyPart } from "lit/directive.js";
import { kelvinText, ReportedDirective, showKelvin } from "./kelvin-output.ts";

const page = new EventTarget();
(globalThis as { window?: unknown }).window = page;

/** A slider with its number, and a render of what Home Assistant reports for both. */
function control(kelvin: number) {
  const slider: Record<string, unknown> = { value: String(kelvin), previousElementSibling: null };
  const output: Record<string, unknown> = { value: kelvinText(kelvin), previousElementSibling: slider };
  slider.nextElementSibling = output;
  const parts = [slider, output].map((element) => {
    const part = { type: PartType.PROPERTY, element, name: "value" };
    return { part: part as unknown as PropertyPart, directive: new ReportedDirective(part as unknown as PartInfo), element };
  });
  return {
    shows: () => [slider.value, output.value],
    move(to: number) {
      slider.value = String(to);
      showKelvin({ target: slider } as unknown as Event);
    },
    report(now: number) {
      [String(now), kelvinText(now)].forEach((value, i) => {
        const result = parts[i].directive.update(parts[i].part, [value]);
        if (result !== noChange) parts[i].element.value = result;
      });
    },
  };
}

test("a light's colour temperature reads in whole kelvin, and nothing while it shows a colour", () => {
  assert.equal(kelvinText(2702.7), "2703 K");
  assert.equal(kelvinText(null), "");
  assert.equal(kelvinText(undefined), "");
});

test("the number follows the slider, and a report meanwhile does not pull it away", () => {
  const c = control(2700);
  c.move(3150);
  assert.deepEqual(c.shows(), ["3150", "3150 K"]);
  c.report(2700);
  assert.deepEqual(c.shows(), ["3150", "3150 K"]);
  page.dispatchEvent(new Event("change"));
});

test("after the release slider and number take the reported value, also when it is the old one again", () => {
  const c = control(2700);
  c.move(2800);
  page.dispatchEvent(new Event("change"));
  c.report(2700);
  assert.deepEqual(c.shows(), ["2700", "2700 K"]);
  c.move(2800);
  page.dispatchEvent(new Event("change"));
  c.report(2800);
  assert.deepEqual(c.shows(), ["2800", "2800 K"]);
});

test("a move that ends without a change, put back or interrupted, does not keep the slider from following", () => {
  for (const end of ["pointerup", "pointercancel", "keyup", "blur"]) {
    const c = control(2700);
    c.move(2800);
    page.dispatchEvent(new Event(end));
    c.report(3000);
    assert.deepEqual(c.shows(), ["3000", "3000 K"], end);
  }
});
