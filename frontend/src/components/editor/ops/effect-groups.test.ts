import assert from "node:assert/strict";
import { test } from "node:test";
import type { HomeAssistant } from "../../../types.ts";
import { effectGroups, groupLabel, lightsWith } from "./effect-groups.ts";

const light = (id: string, friendly_name: string, effect_list?: unknown) => [id, { entity_id: id, state: "on", attributes: { friendly_name, effect_list } }];
const hass = {
  states: Object.fromEntries([
    light("light.stick_2", "Stick 2", ["My Fire", "Aurora"]),
    light("light.stick_1", "Stick 1", ["Aurora", "My Fire", "", "My Fire"]),
    light("light.ceiling", "Ceiling", ["Campfire", "My Fire", "Bad Lightning "]),
    light("light.plain", "Plain"),
    light("light.empty", "Empty", []),
    light("sensor.other", "Other", ["No light"]),
  ]),
} as unknown as HomeAssistant;

test("lights with the same effects share a group, whatever order they list them in", () => {
  assert.deepEqual(effectGroups(hass), [
    { lights: ["Ceiling"], effects: ["Bad Lightning ", "Campfire", "My Fire"] },
    { lights: ["Stick 1", "Stick 2"], effects: ["Aurora", "My Fire"] },
  ]);
  assert.deepEqual(effectGroups(undefined), []);
});

test("a long group names its first lights and counts the rest", () => {
  const g = { lights: ["A", "B", "C", "D", "E"], effects: ["x"] };
  assert.equal(groupLabel(g), "A, B, C +2");
  assert.equal(groupLabel({ ...g, lights: ["A"] }), "A");
});

test("all lights with an effect are found across the groups", () => {
  const groups = effectGroups(hass);
  assert.deepEqual(lightsWith(groups, "My Fire"), ["Ceiling", "Stick 1", "Stick 2"]);
  assert.deepEqual(lightsWith(groups, "my fire"), []);
});
