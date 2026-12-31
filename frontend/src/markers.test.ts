import assert from "node:assert/strict";
import { test } from "node:test";
import { buildMarkers, eventText, furnitureSensorReadout, lightPinLook, placedEntities, scaleGlow, tintGlow, stateText, temperatureBadge, toggleEntity } from "./markers.ts";
import { kelvinToRgb } from "./entities/kinds.ts";
import { emptyBuilding, newFloor } from "./model.ts";
import type { HassEntity, HomeAssistant } from "./types.ts";

const state = (entity_id: string, value: string, attributes: Record<string, unknown> = {}): HassEntity => ({ entity_id, state: value, attributes });

function hassOf(list: HassEntity[], extra: Record<string, unknown> = {}): HomeAssistant {
  const calls: unknown[][] = [];
  return {
    language: "en",
    areas: { lounge: { area_id: "lounge", name: "Lounge" } },
    states: Object.fromEntries(list.map((s) => [s.entity_id, s])),
    callService: async (...args: unknown[]) => void calls.push(args),
    calls,
    ...extra,
  } as unknown as HomeAssistant;
}

test("lights show brightness in percent, or on/off", () => {
  const hass = hassOf([]);
  assert.equal(stateText(hass, state("light.a", "on", { brightness: 255 })), "100 %");
  assert.equal(stateText(hass, state("light.a", "on")), "On");
  assert.equal(stateText(hass, state("light.a", "off")), "Off");
});

test("covers show their position, except while they move", () => {
  const hass = hassOf([]);
  assert.equal(stateText(hass, state("cover.a", "open", { current_position: 30 })), "30 %");
  assert.notEqual(stateText(hass, state("cover.a", "opening", { current_position: 30 })), "30 %");
});

test("a sensor prints its value with its unit, and a word state stays a word", () => {
  const hass = hassOf([]);
  assert.equal(stateText(hass, state("sensor.t", "21.44", { unit_of_measurement: "°C" })), "21.4 °C");
  assert.equal(stateText(hass, state("sensor.s", "sunny")), "sunny");
  const precise = hassOf([], { entities: { "sensor.gas": { entity_id: "sensor.gas", display_precision: 3 } } });
  assert.equal(stateText(precise, state("sensor.gas", "1234.5678", { unit_of_measurement: "m³" })), "1,234.568 m³");
});

test("optional furniture readings carry units and suppress missing states", () => {
  const hass = hassOf([]);
  assert.equal(furnitureSensorReadout(hass, state("sensor.cost", "0.0042", { unit_of_measurement: "€" })), "0.0042 €");
  assert.equal(furnitureSensorReadout(hass, state("sensor.speed", "0", { unit_of_measurement: "Mbit/s" })), "0 Mbit/s");
  assert.equal(furnitureSensorReadout(hass, state("sensor.speed", "1e-3", { unit_of_measurement: "Mbit/s" })), "0.001 Mbit/s");
  assert.equal(furnitureSensorReadout(hass, state("sensor.quality", "good")), "good");
  assert.equal(furnitureSensorReadout(hass, state("sensor.speed", "unavailable")), "");
  assert.equal(furnitureSensorReadout(hass, state("sensor.speed", "unknown")), "");
  assert.equal(furnitureSensorReadout(hass, undefined), "");
});

test("a furniture sensor badge keeps the decimal places set in Home Assistant", () => {
  const cost = state("sensor.cost", "0.2", { unit_of_measurement: "€" });
  const hass = hassOf([cost], { language: "de", entities: { "sensor.cost": { entity_id: "sensor.cost", display_precision: 2 } } });
  assert.equal(furnitureSensorReadout(hass, cost), "0,20 €");
  assert.equal(furnitureSensorReadout(hassOf([cost], { language: "de" }), cost), "0,2 €");
});

test("a media player shows what runs, a heater its temperature", () => {
  const hass = hassOf([]);
  assert.equal(stateText(hass, state("media_player.tv", "playing", { app_name: "Netflix", media_title: "Show" })), "Netflix");
  assert.equal(stateText(hass, state("media_player.tv", "playing", { media_title: "Show" })), "Show");
  assert.equal(stateText(hass, state("climate.h", "heat", { current_temperature: 20.5 })), "20.5 °C");
  assert.equal(stateText(hass, state("climate.h", "off", { current_temperature: 20.5 })), "20.5 °C · Off");
  // the wish and what the device does are shown next to the reading (#205)
  assert.equal(stateText(hass, state("climate.h", "heat", { current_temperature: 19.4, temperature: 19 })), "19.4 °C → 19 °C");
  assert.equal(stateText(hass, state("climate.h", "heat", { current_temperature: 19.4, temperature: 21.5, hvac_action: "heating" })), "19.4 °C → 21.5 °C 🔥");
  assert.equal(stateText(hass, state("climate.h", "cool", { current_temperature: 25, temperature: 23, hvac_action: "cooling" })), "25 °C → 23 °C ❄️");
  assert.equal(stateText(hass, state("climate.h", "heat", { current_temperature: 19.4, temperature: 19, hvac_action: "idle" })), "19.4 °C → 19 °C");
});

test("unknown or unavailable entities read as unavailable", () => {
  const hass = hassOf([]);
  assert.equal(stateText(hass, undefined), stateText(hass, state("light.a", "unavailable")));
});

test("scaleGlow clamps the level and leaves glows alone when the factor is neutral", () => {
  const glow = { level: 1 };
  assert.equal(scaleGlow(glow, 1), glow);
  assert.equal(scaleGlow(glow, null), glow);
  assert.equal(scaleGlow(null, 2), null);
  assert.equal(scaleGlow(glow, 10)?.level, 1.5);
  assert.equal(scaleGlow(glow, 0)?.level, 0.02);
  assert.equal(scaleGlow(glow, 0.5)?.level, 0.5);
});

test("tintGlow replaces the colour with a colour temperature and keeps the level", () => {
  const glow = { color: [1, 0.71, 0.28] as [number, number, number], level: 0.7 };
  assert.equal(tintGlow(glow, null), glow);
  assert.equal(tintGlow(null, 6000), null);
  assert.deepEqual(tintGlow(glow, 6000), { color: kelvinToRgb(6000), level: 0.7 });
});

test("markers: a lamp pin with a light colour of its own glows in it", () => {
  const building = emptyBuilding();
  const floor = newFloor("g", "Ground", 0);
  floor.placements = [{ entity_id: "light.a", x: 1, z: 1, y: null, mount: null, light_kelvin: 6000 }];
  building.floors = [floor];
  const [m] = buildMarkers(hassOf([state("light.a", "on")]), building);
  assert.deepEqual(m.glow?.color, kelvinToRgb(6000));
});

test("markers: placed entities that exist get one, with their room and a default height", () => {
  const building = emptyBuilding();
  const floor = newFloor("g", "Ground", 0);
  floor.rooms = [{ id: "r", name: "Lounge room", area_id: "lounge", points: [[0, 0], [4, 0], [4, 3], [0, 3]], floor_material: "wood" }];
  floor.placements = [
    { entity_id: "light.a", x: 1, z: 1, y: null, mount: null },
    { entity_id: "light.gone", x: 1, z: 1, y: null, mount: null },
    { entity_id: "sensor.t", x: 9, z: 9, y: 1.7, mount: null, name: "Own name" },
  ];
  building.floors = [floor];
  const hass = hassOf([state("light.a", "on", { friendly_name: "Lamp" }), state("sensor.t", "20")]);
  const markers = buildMarkers(hass, building);
  assert.deepEqual(markers.map((m) => m.id), ["light.a", "sensor.t"]);
  assert.equal(markers[0].roomId, "r");
  assert.equal(markers[0].lamp, "ceiling");
  assert.equal(markers[0].active, true);
  assert.equal(markers[1].roomId, null);
  assert.equal(markers[1].y, 1.7);
  assert.equal(markers[1].name, "Own name");
  assert.deepEqual(placedEntities(building), ["light.a", "light.gone", "sensor.t"]);
});

test("toggling uses the service of the entity's own domain", async () => {
  const hass = hassOf([]) as HomeAssistant & { calls: unknown[][] };
  await toggleEntity(hass, "switch.pump");
  assert.deepEqual(hass.calls[0], ["switch", "toggle", { entity_id: "switch.pump" }]);
});

test("a wall button (event entity) shows when it was last pressed, and a dash before its first press", () => {
  const hass = hassOf([]);
  const now = new Date(2026, 10, 1, 18, 0);
  const pressed = state("event.hall_button", new Date(2026, 10, 1, 14, 32).toISOString(), { event_type: "press_short" });
  assert.match(eventText(hass, pressed, now), /14:32|2:32/);
  assert.match(eventText(hass, state("event.hall_button", new Date(2026, 9, 30, 8, 5).toISOString()), now), /30/);
  assert.equal(stateText(hass, state("event.hall_button", "unknown")), "–");
  assert.equal(stateText(hass, state("event.hall_button", "unavailable")), "Unavailable");
});

test("a placed wall button gets a marker", () => {
  const building = emptyBuilding();
  const floor = newFloor("g", "Ground", 0);
  floor.placements = [{ entity_id: "event.hall_button", x: 1, z: 1, y: null, mount: null }];
  building.floors = [floor];
  const markers = buildMarkers(hassOf([state("event.hall_button", "unknown")]), building);
  assert.equal(markers.length, 1);
  assert.equal(markers[0].unavailable, false);
});

test("a placed device takes its own colour and effect while on; a light keeps its own colour", () => {
  const building = emptyBuilding();
  const floor = newFloor("g", "Ground", 0);
  building.floors = [floor];
  floor.placements = [
    { entity_id: "switch.kettle", x: 1, z: 1, y: null, mount: null, on_color: "#3b82f6", on_effect: "pulse" },
    { entity_id: "light.desk", x: 2, z: 1, y: null, mount: null, on_color: "#3b82f6", on_effect: "pulse" },
    { entity_id: "switch.fan", x: 3, z: 1, y: null, mount: null },
  ];
  const markers = buildMarkers(hassOf([state("switch.kettle", "on"), state("light.desk", "on"), state("switch.fan", "on")]), building);
  const by = (id: string) => markers.find((m) => m.id === id)!;
  assert.deepEqual(by("switch.kettle").accent?.map((c) => Math.round(c * 255)), [59, 130, 246]);
  assert.equal(by("switch.kettle").accentEffect, "pulse");
  assert.equal(by("light.desk").accent, undefined);
  assert.equal(by("switch.fan").accent, null);
  assert.equal(by("switch.fan").accentEffect, undefined);
});

test("light markers: standard, compact and minimal look per state (#261)", () => {
  const building = emptyBuilding();
  const floor = newFloor("g", "Ground", 0);
  floor.placements = ["light.on", "light.off", "light.gone", "switch.plug"].map((entity_id) => ({ entity_id, x: 1, z: 1, y: null, mount: null }));
  building.floors = [floor];
  const hass = hassOf([
    state("light.on", "on", { brightness: 153, color_mode: "rgb", rgb_color: [40, 60, 255] }),
    state("light.off", "off"),
    state("light.gone", "unavailable"),
    state("switch.plug", "on"),
  ]);
  const [on, off, gone, plug] = buildMarkers(hass, building);
  assert.equal(on.text, "60 %");
  const looks = (mode: "standard" | "compact" | "minimal" | null | undefined) => [on, off, gone, plug].map((m) => lightPinLook(mode, m));
  assert.deepEqual(looks(undefined), ["standard", "standard", "standard", "standard"]);
  assert.deepEqual(looks("standard"), ["standard", "standard", "standard", "standard"]);
  // an unavailable light counts as off
  assert.deepEqual(looks("compact"), ["pill", "dot", "dot", "standard"]);
  assert.deepEqual(looks("minimal"), ["dot", "hidden", "hidden", "standard"]);
  // a marker set to "always" keeps its dot; a lamp without a light entity is a light as well
  assert.equal(lightPinLook("minimal", { ...off, show: "always" }), "dot");
  assert.equal(lightPinLook("compact", { id: "lamp:f1", active: false }), "dot");
});

test("a thermostat or temperature sensor gives its temperature for the pin; other entities none (#289)", () => {
  const hass = hassOf([]);
  assert.equal(temperatureBadge(hass, state("climate.hall", "heat", { current_temperature: 21.44, temperature: 22 })), "21.4 °C");
  assert.equal(temperatureBadge(hass, state("climate.hall", "heat")), "");
  assert.equal(temperatureBadge(hass, state("sensor.t", "19.2", { device_class: "temperature", unit_of_measurement: "°C" })), "19.2 °C");
  assert.equal(temperatureBadge(hass, state("sensor.t", "unavailable", { device_class: "temperature" })), "");
  assert.equal(temperatureBadge(hass, state("sensor.p", "85", { device_class: "power", unit_of_measurement: "W" })), "");
  assert.equal(temperatureBadge(hass, undefined), "");
});
