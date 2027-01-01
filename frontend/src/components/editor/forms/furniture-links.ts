// The entities a piece of furniture is linked to: what lights it, powers it, shows on its screen, or tells its state.

import { html, nothing, type TemplateResult } from "lit";
import { canHangOff, deviceMeter, meterParent, subMeterIds } from "../../../energy.ts";
import { furnitureEntities, hasScreen, isCooling, isMediaFurniture, isSpeakerFurniture, isStatusSensor, robotRoomSensor } from "../../../devices.ts";
import { isLaundrySensor } from "../../../entities/laundry.ts";
import { isGameAccount } from "../../../live/screen-sources.ts";
import type { I18nKey } from "../../../i18n.ts";
import { ENERGY_DEVICES, MAX_DEVICE_TEMPS, isLamp, type Furniture, type VacuumCalibration } from "../../../model.ts";
import { isClimateFurniture, isPackType, packDisplay, packItem } from "../../../packs.ts";
import { entityOptions, isBinary, isNumeric, isPowerSensor } from "../entities.ts";
import { checkField, entityField, glowField, kelvinField, hint, iconField, markerField, pinShiftField, numberField, selectField, textField } from "../fields.ts";
import type { EditorHost } from "../host.ts";
import { lightEffectFields } from "../light-effect-fields.ts";
import { onLookFields } from "../on-look-fields.ts";
import { lightEffectSource } from "../../../light-effects.ts";
import { calibrationFrom, calibrationFromRooms, dockedAt, gridPlaces, gridRooms, mapCameraFor, nudgeCalibration, type CalibrationNudge, type Place } from "../../../live/vacuum-map.ts";

/** What the forms of a piece of furniture make the editor do. */
export interface FurnitureLinkActions {
  update(patch: Partial<Furniture>): void;
}

const STATE_DOMAINS = /^(binary_sensor|switch|input_boolean|light|fan|person|device_tracker|sensor)\./;
const noneAsNull = (v: string | null) => (v === "none" ? null : v);

/**
 * "State from": an entity lights the top of the item while it is on (two entities light its halves), for any furniture; with
 * a colour or effect of its own the whole item is tinted. `device` is set when the item is linked to a device of its own (a
 * washing machine): its colour and effect while on show without a state entity too.
 */
export function stateLinks(host: EditorHost, item: Furniture, actions: FurnitureLinkActions, device = false): TemplateResult {
  const t = host.t;
  const options = entityOptions(host.hass, (id) => STATE_DOMAINS.test(id));
  const first = !!item.state_entity && item.state_entity !== "none";
  const second = first && !!item.state_entity2 && item.state_entity2 !== "none";
  const splits: ["left_right" | "top_bottom", string][] = [["left_right", t("furn_state_left_right")], ["top_bottom", t("furn_state_top_bottom")]];
  return html`${entityField(host, t("furn_state_entity"), item.state_entity ?? null, undefined, options, (v) => actions.update({ state_entity: noneAsNull(v) }))}
    ${first ? entityField(host, t("furn_state_entity2"), item.state_entity2 ?? null, undefined, options, (v) => actions.update({ state_entity2: noneAsNull(v) })) : nothing}
    ${second ? selectField(host, t("furn_state_split"), item.state_split === "top_bottom" ? "top_bottom" : "left_right", splits, (v) => actions.update({ state_split: v })) : nothing}
    ${first || device
      ? onLookFields(host, item, "#ffb547", (patch) => actions.update(patch))
      : nothing}
    ${hint(t(device && !first ? "furn_on_device_hint" : "furn_state_hint"), "nf-wide")}`;
}

/** The domains an item's main entity can come from, and the label of that field, by what the item is. */
function mainEntity(item: Furniture, hass: EditorHost["hass"]): { accept: (id: string) => boolean; label: I18nKey } {
  const media = isMediaFurniture(item.type);
  // a pack item that only has a status light (a printer's panel, a wallbox's LED) links like any device
  const tvLike = media && (!isPackType(item.type) || packDisplay(item.type));
  if (isLamp(item.type)) return { accept: (id) => /^(light|switch|input_boolean)\./.test(id), label: "furn_entity_light" };
  // before the TV check: a thermostat has a display too, but it links to a climate entity
  if (item.type === "radiator" || isClimateFurniture(item.type)) return { accept: (id) => id.startsWith("climate."), label: "furn_entity_climate" };
  if (tvLike) return { accept: (id) => /^(media_player|switch|input_boolean|light)\./.test(id), label: "furn_entity_tv" };
  if (item.type === "robot_vacuum") return { accept: (id) => id.startsWith("vacuum."), label: "furn_entity_vacuum" };
  if (/:(robot_mower|mower_dock)$/.test(item.type)) return { accept: (id) => id.startsWith("lawn_mower."), label: "furn_entity_mower" };
  // a lawn sprinkler or an irrigation valve box: the valve (or the switch of a pump or a smart plug) that lets the water run
  if (/:(sprinkler|valve_box)$/.test(item.type)) return { accept: (id) => /^(valve|switch|input_boolean)\./.test(id), label: "furn_entity_water" };
  // an extractor is often a relay shown as a light (#267)
  const air = !!packItem(item.type)?.air;
  // a washing machine or a dryer often tells its state in a plain sensor; an own model can be one as well
  const words = LAUNDRY.has(item.type) ? isLaundrySensor : isStatusSensor;
  return { accept: (id) => (air && id.startsWith("light.")) || /^(switch|media_player|fan|input_boolean|climate|vacuum|cover|valve)\./.test(id) || words(hass?.states[id]), label: "furn_entity" };
}

/** What "automatic" would choose for a link: the item is looked at again with that link cleared. */
function automaticLink(host: EditorHost, item: Furniture, key: "entity" | "power" | "fan"): string | null {
  if (!host.hass) return null;
  const probe = structuredClone(host.doc.floors);
  for (const floor of probe) for (const f of floor.furniture) if (f.id === item.id) f[key === "fan" ? "fan_entity" : key] = null;
  return furnitureEntities(host.hass, probe).get(item.id)?.[key] ?? null;
}

const powerLabel = (type: string): I18nKey => (type === "meter" ? "energy_grid" : type === "inverter" ? "energy_solar_sensor" : type === "home_battery" ? "energy_battery_sensor" : "furn_power");

const LAUNDRY = new Set(["washer", "dryer", "own_model"]);

/** Where a washing machine or a dryer shows its stage; an own model can hold two of them. */
function laundryFields(host: EditorHost, item: Furniture, actions: FurnitureLinkActions): TemplateResult {
  const t = host.t;
  const shown = item.laundry_sign ?? "";
  const places: ["" | "door" | "sign" | "both", string][] = [["", t("laundry_sign_none")], ["door", t("laundry_sign_door")], ["sign", t("laundry_sign_above")], ["both", t("laundry_sign_both")]];
  return html`${selectField(host, t("laundry_sign"), shown, places, (v) => actions.update({ laundry_sign: v || null }))}
    ${hint(t("laundry_sign_hint"), "nf-wide")}
    ${item.type === "own_model" && shown
      ? html`${entityField(host, t("laundry_second"), item.laundry_second ?? null, undefined, entityOptions(host.hass!, (id) => /^(sensor|binary_sensor|switch)\./.test(id)), (v) => actions.update({ laundry_second: noneAsNull(v) }))}${hint(t("laundry_second_hint"), "nf-wide")}`
      : nothing}`;
}

const linkBlock = (...rows: (TemplateResult | typeof nothing)[]): TemplateResult => html`<div class="nf-form nf-links">${rows}</div>`;

/**
 * A robot vacuum's own map, tied to the plan. The dock is the anchor — the plan knows where it stands, the camera
 * knows where it stands in the robot's grid — so one tap on the robot is all a calibration needs.
 */
/**
 * Where the robot and its dock are right now. Some integrations only fill the map camera's attributes while they
 * render a frame, so asking for the picture is what makes the position current; the wait is for that frame to
 * arrive, and short enough not to be noticed when it does not change anything.
 */
/** The schema's limit for a grid coordinate. */
const clampGrid = (v: number): number => Math.max(-100000, Math.min(100000, v));

async function currentPlaces(host: EditorHost, picked?: string | null, saved?: [number, number] | null): Promise<{ at: [number, number] | null; dock: [number, number] | null }> {
  const camera = host.hass ? mapCameraFor(host.hass, picked, takenCameras(host)) : null;
  if (!host.hass || !camera) return { at: null, dock: null };
  const stamp = () => {
    const attributes = host.hass?.states[camera]?.attributes ?? {};
    return `${String(attributes.render_count ?? "")}|${JSON.stringify(attributes.vacuum_position ?? null)}`;
  };
  const before = stamp();
  try {
    await host.hass.fetchWithAuth?.(`/api/camera_proxy/${camera}`);
  } catch {
    // the picture is only a way to make the robot render; without it the attributes may simply be older
  }
  for (let i = 0; i < 8 && stamp() === before; i++) await new Promise((resolve) => setTimeout(resolve, 100));
  return gridPlaces(host.hass, camera, saved);
}

/** Buttons that shift, turn and scale a calibration by hand, for a fitted map that sits a little off (#109). */
function nudgeRow(host: EditorHost, item: Furniture, cal: VacuumCalibration): TemplateResult {
  const t = host.t;
  const step = (nudge: CalibrationNudge) => setCal(host, item, nudgeCalibration(cal, nudge));
  const btn = (label: string, title: string, nudge: CalibrationNudge) =>
    html`<button class="nf-btn" title=${title} aria-label=${title} ?disabled=${!host.admin} @click=${() => step(nudge)}>${label}</button>`;
  const [move, turn, grow] = [t("robot_cal_nudge_move"), t("robot_cal_nudge_turn"), t("robot_cal_nudge_grow")];
  return html`${hint(t("robot_cal_nudge"), "nf-wide")}
    <div class="nf-wide" style="display:flex;flex-wrap:wrap;gap:6px">
      ${btn("←", move, { move: [-0.1, 0] })}${btn("→", move, { move: [0.1, 0] })}${btn("↑", move, { move: [0, -0.1] })}${btn("↓", move, { move: [0, 0.1] })}
      ${btn("⟲", turn, { turn: -1 })}${btn("⟳", turn, { turn: 1 })}${btn("−", grow, { grow: 0.99 })}${btn("+", grow, { grow: 1.01 })}
    </div>`;
}

/** The cameras picked on any robot: the automatic lookup leaves them out. */
const takenCameras = (host: EditorHost): string[] => host.doc.floors.flatMap((fl) => fl.furniture.flatMap((f) => (f.type === "robot_vacuum" && f.map_camera ? [f.map_camera] : [])));

/** Stores a robot's calibration on the robot itself, so two robots with their own maps do not share one. */
function setCal(host: EditorHost, item: Furniture, cal: VacuumCalibration | null): void {
  host.change((doc) => {
    for (const fl of doc.floors) for (const f of fl.furniture) if (f.id === item.id) f.vacuum_map = cal;
  });
}

function robotMapBlock(host: EditorHost, item: Furniture): TemplateResult {
  const t = host.t;
  const cal = item.vacuum_map ?? host.doc.settings.vacuum_map ?? null;
  const mapId = host.hass ? mapCameraFor(host.hass, item.map_camera, takenCameras(host)) : null;
  const places = host.hass ? gridPlaces(host.hass, mapId, item.map_dock) : { at: null, dock: null };
  // a map that does not report its dock (#311): keep where it is while the robot stands in it, or type it
  const noMapDock = !!host.hass && !gridPlaces(host.hass, mapId).dock;
  const docked = !!host.hass && dockedAt(host.hass, mapId, furnitureEntities(host.hass, host.doc.floors).get(item.id)?.entity);
  const setDock = (dock: [number, number] | null) => host.change((doc) => void doc.floors.forEach((fl) => fl.furniture.forEach((f) => f.id === item.id && (f.map_dock = dock && [clampGrid(dock[0]), clampGrid(dock[1])]))));
  // read fresh at the click: the picture shown may be older than the robot's last position
  const takeDock = () => void currentPlaces(host, item.map_camera).then((fresh) => fresh.at && setDock(fresh.at));
  const cells = cal ? Math.hypot(cal.gb[0] - cal.ga[0], cal.gb[1] - cal.ga[1]) : 0;
  const metres = cal && cells > 0 ? Math.hypot(cal.b[0] - cal.a[0], cal.b[1] - cal.a[1]) / cells : 0;
  const pick = () => {
    // the place is taken from the tap, the robot's own position from right after it: it is only exact while the
    // robot stands still, which is what the hint asks of it
    host.pickPoint((point) => {
      if (!point) return;
      void currentPlaces(host, item.map_camera, item.map_dock).then((fresh) => {
        if (!fresh.at || !fresh.dock) return;
        const dock: Place = { plan: [item.x, item.z], grid: fresh.dock };
        const res = calibrationFrom(dock, { plan: point, grid: fresh.at }, cal?.mirror ?? false);
        if (res.cal) setCal(host, item, res.cal);
      });
    });
  };
  // the robot's named rooms against the rooms of the floor it stands on: no driving, no tapping (#109)
  const camera = host.hass ? mapCameraFor(host.hass, item.map_camera, takenCameras(host)) : null;
  const robotRooms = host.hass ? gridRooms(host.hass, camera) : [];
  const floor = host.doc.floors.find((f) => f.furniture.some((f2) => f2.id === item.id));
  const fromRooms = () => {
    if (!floor) return;
    const res = calibrationFromRooms(floor.rooms, robotRooms, cal?.mirror ?? false);
    if (res.cal) {
      const fitted = res.cal;
      setCal(host, item, fitted);
    } else alert(t(res.reason === "rooms" ? "robot_cal_rooms_none" : "robot_cal_rooms_bad", { n: res.matched.length }));
  };
  return linkBlock(
    hint(cal ? t("robot_cal_done", { m: metres.toFixed(2) }) : places.at && places.dock ? t("robot_cal_none") : t(places.at ? "robot_cal_nodock" : "robot_cal_need"), "nf-wide"),
    robotRooms.length >= 2
      ? html`<button class="nf-btn nf-wide" ?disabled=${!host.admin || !floor} @click=${fromRooms}>${t("robot_cal_rooms", { n: robotRooms.length })}</button>`
      : nothing,
    noMapDock
      ? html`${item.map_dock
          ? html`<div class="nf-form">${numberField(host, t("robot_dock_x"), item.map_dock[0], (v) => setDock([v, item.map_dock![1]]), 1)}${numberField(host, t("robot_dock_y"), item.map_dock[1], (v) => setDock([item.map_dock![0], v]), 1)}</div>
              <button class="nf-btn nf-wide" ?disabled=${!host.admin} @click=${() => setDock(null)}>${t("robot_dock_forget")}</button>`
          : html`<button class="nf-btn nf-wide" ?disabled=${!host.admin || !docked || !places.at} @click=${takeDock}>${t("robot_dock_take")}</button>
              <button class="nf-btn nf-wide" ?disabled=${!host.admin} @click=${() => setDock(places.at ? [...places.at] : [0, 0])}>${t("robot_dock_type")}</button>`}
          ${hint(t("robot_dock_hint"), "nf-wide")}`
      : nothing,
    html`<button class="nf-btn nf-wide" ?disabled=${!host.admin || !places.at || !places.dock} @click=${pick}>${t("robot_cal_do")}</button>`,
    cal
      ? checkField(host, t("robot_cal_mirror"), !!cal.mirror, (on) => setCal(host, item, { ...cal, mirror: on }))
      : nothing,
    cal ? nudgeRow(host, item, cal) : nothing,
    cal ? html`<button class="nf-btn nf-wide" ?disabled=${!host.admin} @click=${() => (item.vacuum_map ? setCal(host, item, null) : host.change((doc) => void (doc.settings.vacuum_map = null)))}>${t("robot_cal_forget")}</button>` : nothing,
    hint(t("robot_cal_hint"), "nf-wide"),
  );
}

/** Advanced energy mode: the sub-meter an inverter or home battery sits behind (a balcony plant in a flat), else the main meter. */
function deviceMeterLink(host: EditorHost, item: Furniture, actions: FurnitureLinkActions): TemplateResult | typeof nothing {
  const t = host.t;
  const doc = host.doc;
  if (!doc.energy.advanced) return nothing;
  const subs = subMeterIds(doc);
  const meters = doc.floors.flatMap((floor) => floor.furniture.filter((m) => subs.has(m.id)).map((m) => [m.id, `${m.name || t("furn_meter")} · ${floor.name}`] as const));
  return linkBlock(
    selectField(host, t("meter_parent"), deviceMeter(doc, item) ?? "", [["", t("meter_main")], ...meters], (v) => actions.update({ parent_meter: v || null }), { wide: true }),
    hint(t("meter_device_hint"), "nf-wide"),
  );
}

/** Advanced energy mode: the meter a meter hangs off, and for a sub-meter its sign and the floors it feeds. */
function subMeterLinks(host: EditorHost, item: Furniture, actions: FurnitureLinkActions): TemplateResult | typeof nothing {
  const t = host.t;
  const doc = host.doc;
  if (!doc.energy.advanced) return nothing;
  const parents = doc.floors.flatMap((floor) => floor.furniture.filter((m) => canHangOff(doc, item, m)).map((m) => [m.id, `${m.name || t("furn_meter")} · ${floor.name}`] as const));
  const sub = !!meterParent(doc, item);
  const fed = item.meter_floors ?? [];
  const feed = (id: string, on: boolean) => actions.update({ meter_floors: on ? [...fed.filter((f) => f !== id), id] : fed.filter((f) => f !== id) });
  return linkBlock(
    selectField(host, t("meter_parent"), sub ? item.parent_meter! : "", [["", t("meter_parent_none")], ...parents], (v) => actions.update({ parent_meter: v || null }), { wide: true }),
    sub ? checkField(host, t("energy_invert"), !!item.meter_invert, (on) => actions.update({ meter_invert: on })) : nothing,
    sub ? html`<div class="nf-sub nf-wide">${t("meter_floors")}</div>${doc.floors.map((floor) => checkField(host, floor.name, fed.includes(floor.id), (on) => feed(floor.id, on)))}` : nothing,
    hint(t("meter_sub_hint"), "nf-wide"),
  );
}

/** A waste bin, a mailbox or a plant: the sensor it shows (and for a plant, when it counts as thirsty). */
export function careLink(host: EditorHost, item: Furniture, kind: "bin" | "mail" | "plant", actions: FurnitureLinkActions): TemplateResult {
  const t = host.t;
  const accept = kind === "mail" ? (id: string) => /^(binary_sensor|sensor|input_boolean)\./.test(id) : (id: string) => /^(sensor|binary_sensor|calendar)\./.test(id);
  return html`<div class="nf-form nf-links">
    ${entityField(host, t(`care_entity_${kind}` as I18nKey), item.care_entity ?? null, undefined, entityOptions(host.hass, accept), (v) => actions.update({ care_entity: noneAsNull(v) }))}
    ${kind === "plant" ? numberField(host, t("care_thirsty_below"), item.thirsty_below ?? 20, (v) => actions.update({ thirsty_below: Math.min(90, Math.max(1, Math.round(v))) }), 1, 1) : nothing}
    ${hint(t(`care_hint_${kind}` as I18nKey), "nf-wide")}
  </div>`;
}

/** A curtain, roller screen, awning or gate: the cover entity its moving parts follow. */
export function coverLink(host: EditorHost, item: Furniture, actions: FurnitureLinkActions): TemplateResult {
  const t = host.t;
  return html`<div class="nf-form nf-links">
    ${entityField(host, t("furn_cover_entity"), item.cover_entity ?? null, undefined, entityOptions(host.hass, (id) => id.startsWith("cover.")), (v) => actions.update({ cover_entity: noneAsNull(v) }))}
    ${checkField(host, t("furn_cover_inverted"), !!item.cover_inverted, (on) => actions.update({ cover_inverted: on || undefined }), { title: t("furn_cover_inverted_hint") })}
    ${hint(t("furn_cover_hint"), "nf-wide")}
  </div>`;
}

/** A light switch or socket: one entity per button or socket, in order from the left. */
export function gangLinks(host: EditorHost, item: Furniture, gangs: number, actions: FurnitureLinkActions): TemplateResult {
  const t = host.t;
  const socket = /socket/.test(item.type);
  const options = entityOptions(host.hass, (id) => /^(light|switch|input_boolean|fan)\./.test(id));
  const current = item.gang_entities ?? [];
  const set = (i: number) => (v: string | null) => {
    const next = Array.from({ length: gangs }, (_, k) => current[k] ?? null);
    next[i] = noneAsNull(v);
    actions.update({ gang_entities: next });
  };
  return html`<div class="nf-form nf-links">
    ${Array.from({ length: gangs }, (_, i) => entityField(host, gangs === 1 ? t(socket ? "gang_socket_one" : "gang_switch_one") : t(socket ? "gang_socket" : "gang_switch", { n: i + 1 }), current[i] ?? null, undefined, options, set(i)))}
    ${hint(t(socket ? "gang_socket_hint" : "gang_switch_hint"), "nf-wide")}
  </div>`;
}

/** The links of electric furniture: the main entity and the power sensor, and what is special to the kind of device. */
/** A fridge's thermometers: one in the fridge, one in the freezer compartment; the marker shows them and warns when too warm. */
function coolingLinks(host: EditorHost, item: Furniture, actions: FurnitureLinkActions): TemplateResult {
  const t = host.t;
  const temps = entityOptions(host.hass, (id) => {
    const a = host.hass?.states[id]?.attributes;
    return id.startsWith("sensor.") && (a?.device_class === "temperature" || a?.unit_of_measurement === "°C" || a?.unit_of_measurement === "°F");
  });
  return linkBlock(
    entityField(host, t("fridge_temp"), item.temp_entity ?? null, undefined, temps, (v) => actions.update({ temp_entity: noneAsNull(v) })),
    entityField(host, t("freezer_temp"), item.temp_entity2 ?? null, undefined, temps, (v) => actions.update({ temp_entity2: noneAsNull(v) })),
    hint(t("fridge_temp_hint"), "nf-wide"),
  );
}

/** Any other electric device: its own thermometer (an inverter, a battery, a PC), shown on its pin (#112). */
export function deviceTempLink(host: EditorHost, item: Furniture, actions: FurnitureLinkActions): TemplateResult {
  const t = host.t;
  const temps = entityOptions(host.hass, (id) => {
    const a = host.hass?.states[id]?.attributes;
    return id.startsWith("sensor.") && (a?.device_class === "temperature" || a?.unit_of_measurement === "°C" || a?.unit_of_measurement === "°F");
  });
  // further named temperatures (a boiler's flow and return, #118): one more empty row than are set
  const named = item.temps ?? [];
  const setNamed = (i: number, patch: Partial<{ label: string; entity: string }>) => {
    const next = [...named];
    next[i] = { label: next[i]?.label ?? "", entity: next[i]?.entity ?? "", ...patch };
    const kept = next.filter((x) => x.entity && x.entity !== "none");
    // a row with a label but no sensor yet stays while it is being filled in
    actions.update({ temps: next.some((x) => x.entity === "" && x.label) ? next : kept.length ? kept : undefined });
  };
  const removeNamed = (i: number) => {
    const next = named.filter((_, k) => k !== i);
    actions.update({ temps: next.length ? next : undefined });
  };
  const rows = Math.min(MAX_DEVICE_TEMPS, named.length + 1);
  const namedRows = Array.from(
    { length: rows },
    (_, i) => html`${textField(host, t("temp_label", { n: i + 1 }), named[i]?.label ?? "", (v) => setNamed(i, { label: v }), { maxlength: 40, placeholder: t("temp_label_example") })}
      ${entityField(host, t("temp_sensor", { n: i + 1 }), named[i]?.entity ?? null, undefined, temps, (v) => (noneAsNull(v) ? setNamed(i, { entity: v as string }) : removeNamed(i)))}`,
  );
  return linkBlock(
    entityField(host, t("device_temp"), item.temp_entity ?? null, undefined, temps, (v) => actions.update({ temp_entity: noneAsNull(v) })),
    hint(t("device_temp_hint"), "nf-wide"),
    html`${namedRows}${hint(t("device_temps_hint"), "nf-wide")}`,
  );
}

/** Further bulbs of a lamp (night light, ambient ring): up to four lights of the same fixture, one more field than are set. */
function extraLightFields(host: EditorHost, item: Furniture, actions: FurnitureLinkActions): TemplateResult {
  const t = host.t;
  const current = item.extra_lights ?? [];
  const options = entityOptions(host.hass, (id) => id.startsWith("light.") && id !== item.entity && id !== item.color_entity);
  const set = (i: number) => (v: string | null) => {
    const next = [...current];
    if (v && v !== "none") next[i] = v;
    else next.splice(i, 1);
    actions.update({ extra_lights: next.filter(Boolean).length ? next.filter(Boolean) : undefined });
  };
  const rows = Math.min(4, current.length + 1);
  return html`${Array.from({ length: rows }, (_, i) => entityField(host, t("lamp_extra_light", { n: i + 2 }), current[i] ?? null, undefined, options, set(i)))}${hint(t("lamp_extra_hint"), "nf-wide")}`;
}

/** A screen on a games console: the console, and up to four game accounts, one more field than are set. */
function screenSourceFields(host: EditorHost, item: Furniture, actions: FurnitureLinkActions): TemplateResult {
  const { hass, t } = host;
  const current = item.screen_sources ?? [];
  const devices = entityOptions(hass, (id) => id.startsWith("media_player.") || id.startsWith("remote."));
  const accounts = entityOptions(hass, (id) => !!hass && isGameAccount(hass, id));
  const set = (i: number) => (v: string | null) => {
    const next = [...current];
    if (v && v !== "none") next[i] = v;
    else next.splice(i, 1);
    actions.update({ screen_sources: next.filter(Boolean).length ? next.filter(Boolean) : undefined });
  };
  const rows = Math.min(4, current.length + 1);
  return html`${entityField(host, t("screen_device"), item.screen_device ?? null, undefined, devices, (v) => actions.update({ screen_device: noneAsNull(v) }))}${Array.from({ length: rows }, (_, i) => entityField(host, t("screen_source", { n: i + 1 }), current[i] ?? null, undefined, accounts, set(i)))}${hint(t("screen_sources_hint"), "nf-wide")}`;
}

export function furnitureLinks(host: EditorHost, item: Furniture, actions: FurnitureLinkActions): TemplateResult | typeof nothing {
  const { hass } = host;
  if (!hass) return nothing;
  const t = host.t;
  const lamp = isLamp(item.type);
  const main = mainEntity(item, hass);
  const power = entityOptions(hass, (id) => isPowerSensor(hass, id));
  const set = (key: keyof Furniture) => (v: string | null) => actions.update({ [key]: noneAsNull(v) });
  const kindOptions = (accept: (id: string) => boolean) => entityOptions(hass, accept);
  const strings = (host.doc.settings.roof.strings ?? []).filter((s) => s.inverter === item.id).map((s) => s.name);
  const hasLink = !!item.entity && item.entity !== "none";
  // what "automatic" links the item to (looked up once: it walks the whole plan)
  const autoEntity = automaticLink(host, item, "entity");
  const autoPower = automaticLink(host, item, "power");
  // linked to a device of its own (its entity, or only a power sensor that tells when it runs)
  const linkedDevice = (hasLink || (!item.entity && !!autoEntity)) || (!!item.power && item.power !== "none") || (!item.power && !!autoPower);
  const doors = item.type === "fridge_smart" ? kindOptions((id) => id.startsWith("binary_sensor.")) : [];
  const hintKey: I18nKey = item.type === "ceiling_fan" ? "fan_hint" : lamp ? (item.type === "lamp_pendant" ? "lamp_hint_pendant" : "lamp_hint") : isMediaFurniture(item.type) ? "furn_links_hint_tv" : item.type === "robot_vacuum" ? "robot_hint" : "furn_links_hint";
  return html`${linkBlock(
      item.type === "grid_point" ? hint(t("grid_point_hint"), "nf-wide") : entityField(host, t(main.label), item.entity ?? null, autoEntity, kindOptions(main.accept), (v) => actions.update({ entity: v })),
      item.type === "ceiling_fan"
        ? entityField(host, t("furn_fan_entity"), item.fan_entity ?? null, automaticLink(host, item, "fan"), kindOptions((id) => id.startsWith("fan.")), (v) => actions.update({ fan_entity: v }))
        : nothing,
      !lamp && !(ENERGY_DEVICES as readonly string[]).includes(item.type) && !hasScreen(item.type) ? stateLinks(host, item, actions, !isClimateFurniture(item.type) && item.type !== "radiator" && linkedDevice) : nothing,
      lamp && hasLink
        ? html`${entityField(host, t("furn_color_entity"), item.color_entity ?? null, undefined, kindOptions((id) => id.startsWith("light.") && id !== item.entity), set("color_entity"))}${hint(t("furn_color_entity_hint"), "nf-wide")}`
        : nothing,
      lamp && hasLink ? extraLightFields(host, item, actions) : nothing,
      lamp ? glowField(host, item.glow_scale, (v) => actions.update({ glow_scale: v })) : nothing,
      lamp ? kelvinField(host, item.light_kelvin, (v) => actions.update({ light_kelvin: v })) : nothing,
      lamp ? lightEffectFields(host, item, lightEffectSource(hass, item, item.entity && item.entity !== "none" ? item.entity : autoEntity)?.attributes.effect_list, actions.update) : nothing,
      hasScreen(item.type) ? glowField(host, item.ambilight, (v) => actions.update({ ambilight: v }), { label: "ambilight", hint: "ambilight_hint", lowest: 0 }) : nothing,
      (isMediaFurniture(item.type) || isSpeakerFurniture(item.type)) ? glowField(host, item.sound_rings, (v) => actions.update({ sound_rings: v }), { label: "sound_rings", hint: "sound_rings_hint", lowest: 0 }) : nothing,
      hasScreen(item.type) ? screenSourceFields(host, item, actions) : nothing,
      LAUNDRY.has(item.type) && linkedDevice ? laundryFields(host, item, actions) : nothing,
      item.type === "grid_point" ? nothing : entityField(host, t(meterParent(host.doc, item) ? "meter_sub_power" : powerLabel(item.type)), item.power ?? null, autoPower, power, (v) => actions.update({ power: v })),
    )}
    ${isCooling(item.type) ? coolingLinks(host, item, actions) : lamp || item.type === "grid_point" ? nothing : deviceTempLink(host, item, actions)}
    ${item.type === "meter" ? subMeterLinks(host, item, actions) : nothing}
    ${item.type === "inverter" || item.type === "home_battery" ? deviceMeterLink(host, item, actions) : nothing}
    ${item.type === "meter" && !meterParent(host.doc, item) ? linkBlock(entityField(host, t("furn_export"), item.export ?? null, undefined, power, set("export")), hint(t("furn_export_hint"), "nf-wide")) : nothing}
    ${item.type === "inverter" && (host.doc.settings.roof.solar ?? []).length > 0 ? hint(strings.length > 0 ? t("inverter_strings", { names: strings.join(", ") }) : t("inverter_strings_none"), "nf-wide") : nothing}
    ${item.type === "home_battery"
      ? linkBlock(
          entityField(host, t("furn_soc"), item.soc ?? null, undefined, kindOptions((id) => isNumeric(id) && (hass.states[id]?.attributes.device_class === "battery" || hass.states[id]?.attributes.unit_of_measurement === "%")), set("soc")),
          entityField(host, t("furn_charge"), item.charge ?? null, undefined, power, set("charge")),
          hint(t("furn_charge_hint"), "nf-wide"),
        )
      : nothing}
    ${item.type === "wallbox" ? linkBlock(entityField(host, t("furn_wallbox_status"), item.status ?? null, undefined, kindOptions((id) => isBinary(id) || isNumeric(id)), set("status"))) : nothing}
    ${!lamp || item.entity
      ? html`${checkField(host, t("device_confirm"), !!item.confirm, (on) => actions.update({ confirm: on }), { title: t("device_confirm_hint") })}
        <div class="nf-form">${markerField(host, item.marker ?? null, (v) => actions.update({ marker: v }))}${iconField(host, item.icon, (v) => actions.update({ icon: v }))}${lamp ? nothing : pinShiftField(host, item.pin_offset, (v) => actions.update({ pin_offset: v }))}</div>`
      : nothing}
    ${item.type === "robot_vacuum"
      ? linkBlock(entityField(host, t("furn_robot_room"), item.room_sensor ?? null, robotRoomSensor(hass, furnitureEntities(hass, host.doc.floors).get(item.id)?.entity ?? null, null), kindOptions(isNumeric), (v) => actions.update({ room_sensor: v })))
      : nothing}
    ${item.type === "robot_vacuum"
      ? linkBlock(entityField(host, t("furn_robot_camera"), item.map_camera ?? null, mapCameraFor(hass, null, takenCameras(host)), kindOptions((id) => id.startsWith("camera.") || id.startsWith("device_tracker.")), (v) => actions.update({ map_camera: v === "none" ? null : v, map_dock: null })), hint(t("furn_robot_camera_hint"), "nf-wide"))
      : nothing}
    ${item.type === "robot_vacuum" && hasLink ? robotMapBlock(host, item) : nothing}
    ${item.type === "fridge_smart"
      ? html`${linkBlock(entityField(host, t("furn_door_left"), item.door_left ?? null, undefined, doors, (v) => actions.update({ door_left: v })), entityField(host, t("furn_door_right"), item.door_right ?? null, undefined, doors, (v) => actions.update({ door_right: v })))}
        ${hint(t("fridge_hint"))}`
      : nothing}
    ${hint(t(hintKey))}`;
}
