import assert from "node:assert/strict";
import { test } from "node:test";
import { PATTERN_TILE_PASS } from "./materials.ts";

// floor tone (tile.x) and floor gloss (tile.y) are stored as 4 * code on top of the atlas cell: both must be reduced
test("the pattern pass reads the atlas cell of tile.x and tile.y modulo 4", () => {
  assert.match(PATTERN_TILE_PASS, /mod\(tile\.x, 4\.0\), mod\(tile\.y, 4\.0\)/);
});
