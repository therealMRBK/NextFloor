// What kind of device an entity is, whether it is "on", how a light glows, and a few unit helpers.
// Pure functions: no Lit, no three.js.

import { effectColor } from "./effect-looks.ts";
import type { LampMount } from "../model.ts";
import type { HassEntity, HomeAssistant } from "../types.ts";

export type DeviceKind = "light" | "switch" | "fan" | "cover" | "climate" | "media" | "lock" | "sensor" | "binary" | "scene" | "script";

/** The Home Assistant domain, i.e. the part of the id before the dot. */
export const domainOf = (entityId: string): string => entityId.slice(0, entityId.indexOf("."));

const KIND_OF_DOMAIN: Record<string, DeviceKind> = {
  light: "light",
  switch: "switch",
  input_boolean: "switch",
  // a water valve (irrigation, the main water) opens and closes like a switch turns on and off
  valve: "switch",
  fan: "fan",
  cover: "cover",
  climate: "climate",
  media_player: "media",
  lock: "lock",
  sensor: "sensor",
  binary_sensor: "binary",
  // a wall button or remote: its state is the time of its last press, shown like a reading
  event: "sensor",
  scene: "scene",
  script: "script",
};

export const kindOf = (entityId: string): DeviceKind | null => KIND_OF_DOMAIN[domainOf(entityId)] ?? null;

/** The order kinds are listed in. */
export const KIND_ORDER: DeviceKind[] = ["light", "cover", "climate", "media", "switch", "fan", "lock", "binary", "sensor", "scene", "script"];

/** The kinds of markers one can choose to see outside the opened room: device kinds, furniture with an own tap action, and the rest. */
export type MarkerKind = Exclude<DeviceKind, "scene" | "script"> | "tap" | "other";
export const MARKER_KINDS: MarkerKind[] = ["light", "cover", "climate", "media", "switch", "fan", "lock", "binary", "sensor", "tap", "other"];

/** The kind of a marker by its id: an entity, or one of NextFloor's own (a lamp without light, a light switch plate, a tap action, the grid). */
export function markerKind(id: string, lamp = false): MarkerKind {
  if (lamp || id.startsWith("lamp:")) return "light";
  if (id.startsWith("tap:")) return "tap";
  if (id.startsWith("gang:")) return "switch";
  if (id === "grid" || id.startsWith("readout:")) return "sensor";
  const kind = kindOf(id);
  return kind && kind !== "scene" && kind !== "script" ? kind : "other";
}

/** Kinds a tap on the marker can switch. */
export const TOGGLE_KINDS = new Set<DeviceKind>(["light", "switch", "fan"]);

/** Scenes and scripts live in the room panel; they have no place in the room. */
export const isPlaceable = (kind: DeviceKind | null): boolean => kind !== null && kind !== "scene" && kind !== "script";

/** Gone or unknown; an event entity (a wall button) is "unknown" until its first press and is there all the same. */
export const isUnavailable = (st: HassEntity | undefined): boolean => !st || st.state === "unavailable" || (st.state === "unknown" && !st.entity_id.startsWith("event."));

const MOTION_CLASSES = new Set(["motion", "occupancy", "presence", "moving"]);

/** A binary sensor that tells motion, occupancy or presence. */
export const isMotionSensor = (hass: HomeAssistant | undefined, entityId: string): boolean =>
  entityId.startsWith("binary_sensor.") && MOTION_CLASSES.has(String(hass?.states[entityId]?.attributes.device_class ?? ""));

/** A cover that only sends commands (assumed state, a garage remote) and so stays unknown: its buttons still work. */
export const assumedCover = (st: HassEntity | undefined): boolean => !!st && st.entity_id.startsWith("cover.") && st.state === "unknown" && st.attributes.assumed_state === true;

/** The covers "open all" / "close all" move at once: those that answer (a garage remote included), but never one that asks first. */
export const groupCovers = (covers: readonly HassEntity[], asking: ReadonlySet<string> | null | undefined): string[] =>
  covers.filter((c) => (!isUnavailable(c) || assumedCover(c)) && !asking?.has(c.entity_id)).map((c) => c.entity_id);

/** The entity's name without the area in front of it: "Lounge Ceiling light" in the Lounge reads "Ceiling light". */
export function entityName(hass: HomeAssistant | undefined, entityId: string, areaName?: string): string {
  // a friendly_name set in YAML can be a number: the name is always text
  const name = String(hass?.states[entityId]?.attributes.friendly_name ?? hass?.entities?.[entityId]?.name ?? entityId);
  if (!areaName || name.length <= areaName.length + 1) return name;
  if (!name.toLowerCase().startsWith(`${areaName.toLowerCase()} `)) return name;
  const rest = name.slice(areaName.length + 1);
  return rest[0].toUpperCase() + rest.slice(1);
}

// ---------------------------------------------------------------- is it on?

/** Sensor states (a printer, a washing machine) that say the device is at work. */
const AT_WORK = new Set(["running", "printing", "prepare", "preparing", "slicing", "heating", "busy", "working", "active", "washing", "rinsing", "spinning", "drying", "cleaning", "in_progress", "in progress", "on"]);

/** A status sensor reports a fixed set of words (running, idle, finished ...) and furniture can follow it. */
export const isStatusSensor = (st: HassEntity | undefined): boolean => !!st && st.entity_id.startsWith("sensor.") && st.attributes.device_class === "enum";

/** "Active" lights a marker up: a lamp that is on, an open cover, a heater heating, a playing player, an open window ... */
export function isActive(st: HassEntity | undefined): boolean {
  if (!st) return false;
  // a robot vacuum counts as active while it cleans or drives back to its dock
  if (st.entity_id.startsWith("vacuum.")) return ["cleaning", "returning"].includes(st.state);
  if (st.entity_id.startsWith("valve.")) return st.state === "open" || st.state === "opening";
  const kind = kindOf(st.entity_id);
  if (kind === "light" || kind === "switch" || kind === "fan" || kind === "binary") return st.state === "on";
  if (kind === "cover") return st.state === "open" || st.state === "opening";
  if (kind === "climate") return ["heating", "cooling"].includes(String(st.attributes.hvac_action));
  if (kind === "media") return st.state === "playing";
  if (kind === "lock") return st.state === "unlocked" || st.state === "open";
  if (kind === "sensor") return isStatusSensor(st) && AT_WORK.has(st.state.toLowerCase());
  return false;
}

// ---------------------------------------------------------------- light colour

export type Rgb = [number, number, number];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** A rough colour for a colour temperature (2200 K warm to 6500 K cool, about white at 6000 K), kept soft on the dark floor. */
export function kelvinToRgb(kelvin: number): Rgb {
  const t = clamp01((kelvin - 2200) / (6500 - 2200));
  const warm: Rgb = [1, 0.66, 0.26];
  const cool: Rgb = [0.9, 0.95, 1]; // ~6000 K reads as near neutral white, not blue
  return [0, 1, 2].map((i) => warm[i] + (cool[i] - warm[i]) * t) as Rgb;
}

/**
 * The colour (channels 0..1) a light shows, or null without one. While it plays an effect, the effect's name counts: many lights keep
 * reporting the colour from before. In a white mode an rgb_color can be left over from an earlier colour, so there the colour
 * temperature counts. Effects in `mapped` were set up by hand for this lamp and keep the colour the light reports.
 */
export function reportedColor(attributes: HassEntity["attributes"], mapped?: Record<string, string>): Rgb | null {
  const byName = mapped && Object.prototype.hasOwnProperty.call(mapped, String(attributes.effect)) ? null : effectColor(attributes.effect);
  if (byName) return byName;
  const rgb = attributes.rgb_color as Rgb | undefined;
  const whiteModes = ["color_temp", "brightness", "onoff"];
  if (rgb && !whiteModes.includes(String(attributes.color_mode))) return [rgb[0] / 255, rgb[1] / 255, rgb[2] / 255];
  return typeof attributes.color_temp_kelvin === "number" ? kelvinToRgb(attributes.color_temp_kelvin) : null;
}

/**
 * Colour (channels 0..1) and strength (0..1) of a lit lamp, or null when it is off. `colorFrom` is the bulb itself
 * when a relay switches the light and only the bulb knows its colour and brightness.
 */
export function lightGlow(st: HassEntity | undefined, colorFrom?: HassEntity, mapped?: Record<string, string>): { color: Rgb; level: number } | null {
  if (!st || st.state !== "on") return null;
  const source = colorFrom && !["unavailable", "unknown"].includes(colorFrom.state) ? colorFrom.attributes : st.attributes;
  // perceptual curve: a lamp at 10 % still looks on (about 0.45), full brightness is 1
  const level = typeof source.brightness === "number" ? 0.2 + 0.8 * Math.sqrt(clamp01(source.brightness / 255)) : 1;
  return { color: reportedColor(source, mapped) ?? [1, 0.71, 0.28], level }; // else the default warm amber
}

/**
 * Whether an entity linked to a lamp makes it shine: lights, switches and the like do; a sensor or a binary sensor that
 * reports "on" (a device's status) does not, except a binary sensor that says a light is on.
 */
export function shinesAsLamp(st: HassEntity | undefined): boolean {
  if (!st) return false;
  const domain = st.entity_id.split(".")[0];
  if (domain === "sensor") return false;
  if (domain === "binary_sensor") return st.attributes.device_class === "light";
  return true;
}

/**
 * A fixture with several bulbs (a main light, a night light, an ambient ring): it glows with its main light, and while that is off
 * with the first other light that is on, a little dimmer.
 */
export function fixtureGlow(main: HassEntity | undefined, others: (HassEntity | undefined)[], colorFrom?: HassEntity, mapped?: Record<string, string>): { color: Rgb; level: number } | null {
  const own = lightGlow(main, colorFrom, mapped);
  if (own) return own;
  for (const st of others) {
    const glow = lightGlow(st);
    if (glow) return { color: glow.color, level: glow.level * 0.6 };
  }
  return null;
}

/** Default height of a marker above the floor, in metres. */
export function defaultHeight(kind: DeviceKind, floorHeight: number, mount: LampMount | null = null): number {
  if (kind === "light" && mount === "floor") return 1.95;
  if (kind === "light" && mount === "table") return 1.25;
  if (kind === "light" && mount === "wall") return 1.95;
  switch (kind) {
    case "light":
      return Math.max(0.5, floorHeight - 0.25);
    case "cover":
      return Math.min(2, floorHeight - 0.3);
    case "climate":
      return 0.6;
    case "media":
      return 0.9;
    case "binary":
    case "sensor":
      return 1.4;
    default:
      return 1.05;
  }
}

/** Glow colour of a TV for the app that is running (the apps' brand colours). */
export function appColor(st: HassEntity | undefined): Rgb | null {
  if (!st || isUnavailable(st) || st.state === "off" || st.state === "standby") return null;
  const { app_name, source, app_id } = st.attributes;
  const text = `${app_name ?? ""} ${source ?? ""} ${app_id ?? ""}`.toLowerCase();
  const brands: [string[], Rgb][] = [
    [["netflix"], [0.9, 0.04, 0.08]],
    [["youtube"], [1, 0.1, 0.15]],
    [["prime", "amazon"], [0.1, 0.6, 0.95]],
    [["disney"], [0.2, 0.35, 1]],
    [["spotify"], [0.12, 0.85, 0.4]],
    [["zdf", "ard", "mediathek"], [1, 0.5, 0.1]],
  ];
  return brands.find(([words]) => words.some((w) => text.includes(w)))?.[1] ?? [0.22, 0.88, 1];
}

// ---------------------------------------------------------------- temperature units

/** The temperature unit Home Assistant uses: "°F" for US units, else "°C". */
export const tempUnit = (hass: HomeAssistant): "°C" | "°F" => (hass.config?.unit_system?.temperature === "°F" ? "°F" : "°C");

/** A reading in its unit (°F, K, anything else counts as °C) converted to °C. */
export function toCelsius(value: number, unit: unknown): number {
  if (unit === "°F") return ((value - 32) * 5) / 9;
  if (unit === "K") return value - 273.15;
  return value;
}

/** °C converted to the unit Home Assistant shows. */
export const fromCelsius = (hass: HomeAssistant, celsius: number): number => (tempUnit(hass) === "°F" ? (celsius * 9) / 5 + 32 : celsius);
