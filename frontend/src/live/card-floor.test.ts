import assert from "node:assert/strict";
import { test } from "node:test";
import { liveCardFloor, lhCardsIn, placeLiveCard, settleLiveCard, type LiveCard } from "./cards.ts";

// #255: the house card lay over the clock and the weather card on a phone
const covers = [
  { x0: 12, x1: 162, bottom: 73 }, // clock
  { x0: 12, x1: 378, bottom: 330 }, // calendar and weather, full width on a phone
  { x0: 300, x1: 380, bottom: 40 },
];

test("a short stage: the clamp at the bottom never lifts a card above the room buttons (#203)", () => {
  // 192 px high, room buttons end at 46 (floor 54): a card of 150 would sit at 54..204, the limit says 122, the buttons win
  assert.equal(settleLiveCard(card(100, 150), [], 54, 192, 54), 204);
  assert.equal(settleLiveCard(card(100, 70), [], 54, 192, 54), 124);
});

test("a card under the stacked cards stays below the lowest one it shares columns with", () => {
  assert.equal(liveCardFloor(100, 280, covers), 338);
});

test("a card beside the covers is not pushed", () => {
  assert.equal(liveCardFloor(100, 280, [{ x0: 300, x1: 380, bottom: 200 }]), 0);
  assert.equal(liveCardFloor(100, 280, []), 0);
});

const card = (y: number, h = 100, x0 = 20, x1 = 300) => ({ x0, x1, y, h });
const taken = { x0: 10, x1: 310, y0: 250, y1: 350 };

test("wide stage: a card with no room above overlaps as in 0.36.0.5, it is not sent down", () => {
  // floor 200: the card (h 100) fits only at 300..400 or lower; the taken card sits at 250..350, up would be 242 < 300
  assert.equal(settleLiveCard(card(340), [taken], 200, 0), 300);
});

test("narrow stage: a card with no room above goes below the card it hit", () => {
  assert.equal(settleLiveCard(card(340), [taken], 200, 700), 458);
});

test("narrow stage: a card never goes lower than the round buttons at the bottom", () => {
  assert.equal(settleLiveCard(card(340), [taken], 200, 500), 300);
  // anchored low (a bottom corner clock is no cover, so the floor stays 0): clamped above the buttons
  assert.equal(settleLiveCard(card(690), [], 0, 700), 630);
});

test("a stack scrolled out of view does not pull the card down: only the visible bottom is a cover", () => {
  assert.equal(liveCardFloor(20, 300, [{ x0: 12, x1: 378, bottom: 250 }]), 258);
});

// #255, second round: on a phone nothing fit below the stack, the old placement put the card back over it
test("narrow stage: a floating card always stays below the stack, even when there is no room left", () => {
  const h = 96;
  const bottom = placeLiveCard({ x0: 20, x1: 300, y: 300, h }, [], 54, 600, 641);
  assert.ok(bottom - h >= 600, `top ${bottom - h} is above the stack bottom 600`);
});

test("wide stage: placement is exactly the one of 0.36.0.5", () => {
  assert.equal(placeLiveCard(card(340), [taken], 200, null, 700), settleLiveCard(card(340), [taken], 200, 0));
});

test("narrow stage: the house and car cards go into the stack, the others float, indices kept", () => {
  const cards = [{ kind: "house" }, { kind: "car" }, { kind: "printer" }, { kind: "car" }, { kind: "media" }] as LiveCard[];
  assert.deepEqual(lhCardsIn(cards, "stack").map((x) => x.i), [0, 1, 3]);
  assert.deepEqual(lhCardsIn(cards, "float").map((x) => x.i), [2, 4]);
  assert.deepEqual(lhCardsIn(cards, "all").map((x) => x.i), [0, 1, 2, 3, 4]);
});

test("heat pumps share the scrollable stack with energy on narrow stages (#345)", () => {
  const cards = [{ kind: "house" }, { kind: "heatpump" }] as LiveCard[];
  assert.deepEqual(lhCardsIn(cards, "stack").map(({ i }) => i), [0, 1]);
  assert.deepEqual(lhCardsIn(cards, "float"), []);
  assert.deepEqual(lhCardsIn(cards, "all").map(({ i }) => i), [0, 1]);
});
