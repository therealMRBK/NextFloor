import assert from "node:assert/strict";
import { test } from "node:test";
import { newFloor } from "../../../model.ts";
import type { CanvasContext } from "./context.ts";
import { freeWallsLayer } from "./plan.ts";

test("only draggable free walls offer a grab cursor and end grips (#347)", () => {
  const floor = newFloor("f", "Floor", 0);
  floor.walls = [{ id: "w", a: [0, 0], b: [3, 0], thickness: null }];
  for (const [tool, admin, locked] of [[null, true, false], ["wall", true, false], ["select", false, false], ["select", true, true], ["select", true, false], ["furniture", true, false]] as const) {
    const ctx = { host: { admin, doc: { settings: { lock_plan: locked, wall_interior: 0.1 } } }, toScreen: (p: number[]) => p } as unknown as CanvasContext;
    const movable = tool !== null && tool !== "wall" && admin && !locked;
    for (const selected of [null, "w"]) {
      const layer = JSON.stringify(freeWallsLayer(ctx, floor, selected, tool, "w"));
      assert.equal(layer.includes("nf-wall-grab"), movable);
      assert.equal(layer.includes("data-wall-end"), movable, "hover handles exist only for movable walls");
      assert.equal(layer.includes("nf-free-wall-hover"), movable);
      assert.equal(layer.includes("nf-free-wall-sel"), selected === "w");
    }
  }
});
