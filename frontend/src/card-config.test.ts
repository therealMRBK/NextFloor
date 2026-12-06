import assert from "node:assert/strict";
import { test } from "node:test";
import { ROOM_FACTS } from "./card-config.ts";
import type { BuildingSettings } from "./model.ts";

test("room_panel_facts offers every fact the plan can switch off, under the same ids (#278)", () => {
  const planIds: NonNullable<BuildingSettings["room_facts_off"]> = ["sun", "comfort", "air", "circuits"];
  const ids: readonly string[] = ROOM_FACTS;
  for (const id of planIds) assert.ok(ids.includes(id), id);
  for (const id of ["temperature", "humidity", "power", "windows", "presence", "battery", "energy", "sun_year", "curve"]) assert.ok(ids.includes(id), id);
});
