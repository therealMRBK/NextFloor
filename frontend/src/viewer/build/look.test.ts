import assert from "node:assert/strict";
import { test } from "node:test";
import { WALL_MATERIALS } from "../../model.ts";
import { WALL_MATERIAL_INDEX } from "./look.ts";

// the German and English names need no test: `EN` is typed `Record<Key, string>`
// with `Key` from the German texts, so a missing name fails `npm run typecheck`.
test("every wall material has an index, and the indexes are the positions in the list", () => {
  for (const [i, m] of WALL_MATERIALS.entries()) assert.equal(WALL_MATERIAL_INDEX[m], i, m);
  for (const m of Object.keys(WALL_MATERIAL_INDEX)) assert.ok(WALL_MATERIALS.includes(m as never), m);
});
