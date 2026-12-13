import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { box, entity, floorWith, hassOf } from "../entities/fixtures.ts";
import type { Building, Furniture } from "../model.ts";
import { packType, setPacks, type FurniturePack } from "../packs.ts";
import { airFlow, airInPlan, climateGlow } from "./air.ts";

// the shipped pack, as it is, with the real type ids
const pack = JSON.parse(readFileSync(new URL("../../../custom_components/nextfloor/packs/nextfloor.a_haustechnik.json", import.meta.url), "utf8")) as FurniturePack;
setPacks([pack]);
const piece = (item: string, extra: Partial<Furniture> = {}): Furniture => ({ id: item, type: packType(pack.id, item), x: 2, z: 2, rotation: 0, w: 0.85, d: 0.29, h: 0.22, variant: null, ...extra }) as Furniture;
const house = (f: Furniture[]): Building => ({ version: 1, floors: [floorWith([box("r", 0, 0, 5, 5)], { id: "g", furniture: f })], settings: { roof: { type: "none", pitch: 35, overhang: 0 } }, energy: {}, presence: [] }) as unknown as Building;

test("an extractor linked to a light, switch or fan moves air while it is on, by its speed", () => {
  assert.equal(airFlow(entity("light.wc", "off")), null);
  assert.ok(airFlow(entity("light.wc", "on")));
  const slow = airFlow(entity("fan.f", "on", { percentage: 25 }))!, fast = airFlow(entity("fan.f", "on", { percentage: 100 }))!;
  assert.ok(fast.level > slow.level);
  const hass = hassOf([entity("light.wc", "on")]);
  const [spot] = airInPlan(hass, house([piece("exhaust_fan", { entity: "light.wc", d: 0.3, w: 0.3, h: 0.06 })]), null);
  assert.deepEqual([spot.inward, spot.dir], [true, [0, 1, 0]]);
  assert.deepEqual(airInPlan(hassOf([entity("light.wc", "off")]), house([piece("exhaust_fan", { entity: "light.wc" })]), null), []);
});

test("a split indoor unit blows cold, warm or neutral air by hvac_action, and nothing when idle or drying", () => {
  const run = (state: string, attrs: Record<string, unknown>) => airInPlan(hassOf([entity("climate.ac", state, attrs)]), house([piece("split_indoor", { entity: "climate.ac" })]), null)[0];
  const cool = run("cool", { hvac_action: "cooling", fan_mode: "high" }), warm = run("heat", { hvac_action: "heating" });
  assert.ok(cool.color[2] > cool.color[0] && warm.color[0] > warm.color[2]);
  assert.ok(cool.dir[1] < 0 && !cool.inward, "angled down, leaving the unit");
  assert.ok(run("fan_only", { hvac_action: "fan" }));
  assert.equal(run("cool", { hvac_action: "idle" }), undefined);
  assert.equal(run("dry", { hvac_action: "drying" }), undefined);
  assert.equal(run("off", { hvac_action: "off" }), undefined);
});

test("items without an air field stay still", () => {
  assert.deepEqual(airInPlan(hassOf([entity("switch.p", "on")]), house([piece("gas_boiler", { entity: "switch.p" })]), null), []);
});

test("a thermostat without a screen part glows as a whole while it cools, as while it heats", () => {
  assert.deepEqual(climateGlow({ hvac_action: "cooling" }, true), { color: [0.3, 0.6, 1], level: 0.7, heat: true });
  assert.equal(climateGlow({ hvac_action: "cooling" }, false)?.heat, undefined);
  assert.equal(climateGlow({ hvac_action: "heating" }, true)?.heat, true);
  assert.equal(climateGlow({ hvac_action: "idle" }, true), null);
});
