// The side panel's floor part: the floors of the house as chips, and the form of the selected floor.

import { html, nothing, type TemplateResult } from "lit";
import { DEFAULT_PAINT_OUTSIDE, WALL_MATERIALS, type Floor } from "../../../model.ts";
import type { I18nKey } from "../../../i18n.ts";
import type { HassFloor } from "../../../types.ts";
import { checkField, colorField, entityField, hint, numberField, selectField, textField } from "../fields.ts";
import { entityOptions } from "../entities.ts";
import { floorAreas, totalOf } from "../../../geometry/living-area.ts";
import { formatArea } from "../../../units.ts";
import type { EditorHost } from "../host.ts";
import { freeHaFloors, linkableHaFloors, unplacedAreas } from "../ops/floors.ts";
import type { SideState } from "../side-state.ts";

/** What the floor form makes the editor do. */
export interface FloorActions {
  openFloor(id: string): void;
  addFloor(from: HassFloor | null): void;
  moveFloor(direction: -1 | 1): void;
  deleteFloor(): void;
  /** Copies the open floor on top of the house, with what the choices take along. */
  duplicateFloor(options: { furniture: boolean; devices: boolean; outdoor: boolean }): void;
  addAreaRooms(floor: Floor): void;
  closeGaps(): void;
  /** Makes a room of every area the free walls close off (#125). */
  roomsFromWalls(): void;
  /** Moves everything on the floor (or house) by the typed distance. */
  shift(): void;
  turn(): void;
  /** Makes the editor's current 3D camera the one this floor opens with. */
  rememberView(): void;
  /** Opens the plan on paper (every floor, with the areas) to print or save as PDF. */
  print(): void;
  /** Saves the open floor (or every floor) as PNG picture(s) seen from above (#122). */
  exportImage(choice: { furniture: boolean; dimensions: boolean; names: boolean }, all: boolean): void;
}

/** The living area of the floor and the house, and the button for the plan on paper. */
function areaRow(host: EditorHost, floor: Floor, floorActions: FloorActions, state: SideState): TemplateResult | typeof nothing {
  if (floor.layer || !floor.rooms.length) return nothing;
  const t = host.t;
  const here = totalOf(floorAreas(host.doc, floor)).living;
  const house = totalOf(host.doc.floors.flatMap((f) => floorAreas(host.doc, f))).living;
  return html`<p class="nf-sub nf-wide" title=${t("living_area_hint")}>
      ${t(host.doc.floors.length > 1 ? "living_area_floor_house" : "living_area_floor", { floor: formatArea(host.hass, here), house: formatArea(host.hass, house) })}
    </p>
    <div class="nf-actions nf-wide"><button class="nf-btn" title=${t("print_plan_hint")} @click=${() => floorActions.print()}>🖨️ ${t("print_plan")}</button></div>
    ${imageExport(host, floorActions, state)}`;
}

/** The plan as a picture: what it shows, and the buttons for this floor and for every floor (#122). */
function imageExport(host: EditorHost, floorActions: FloorActions, state: SideState): TemplateResult {
  const t = host.t;
  const choice = state.imageChoice;
  const set = (patch: Partial<typeof choice>) => (state.imageChoice = { ...choice, ...patch });
  return html`${checkField(host, t("image_furniture"), choice.furniture, (on) => set({ furniture: on }))}
    ${checkField(host, t("image_dimensions"), choice.dimensions, (on) => set({ dimensions: on }))}
    ${checkField(host, t("image_names"), choice.names, (on) => set({ names: on }))}
    <div class="nf-actions nf-wide">
      <button class="nf-btn" title=${t("image_export_hint")} @click=${() => floorActions.exportImage(choice, false)}>🖼 ${t("image_export")}</button>
      ${host.doc.floors.length > 1 ? html`<button class="nf-btn" @click=${() => floorActions.exportImage(choice, true)}>🖼 ${t("image_export_all")}</button>` : nothing}
    </div>`;
}

/** The chips of the floors, top floor first, and the button that adds one: straight away, or after choosing a floor of Home Assistant. */
function floorChips(host: EditorHost, state: SideState, floorActions: FloorActions, selected: string | null): TemplateResult {
  const free = freeHaFloors(host.doc, host.hass?.floors);
  const addClicked = () => (free.length > 0 ? (state.floorMenu = !state.floorMenu) : floorActions.addFloor(null));
  return html`<div class="nf-floor-list">
      ${[...host.doc.floors].reverse().map((f) => html`<button class="nf-chip" aria-pressed=${f.id === selected} @click=${() => floorActions.openFloor(f.id)}>${f.name}</button>`)}
      ${host.admin ? html`<button class="nf-btn" aria-expanded=${state.floorMenu} @click=${addClicked}>+ ${host.t("add_floor")}</button>` : nothing}
    </div>
    ${host.admin && state.floorMenu
      ? html`<div class="nf-floor-menu">
          ${hint(host.t("floor_from_ha"))}
          ${free.map((f) => html`<button class="nf-btn" @click=${() => floorActions.addFloor(f)}>${f.name}${f.level != null ? html` <span class="nf-sub">· ${host.t("level", { n: f.level })}</span>` : nothing}</button>`)}
          <button class="nf-btn" @click=${() => floorActions.addFloor(null)}>${host.t("floor_empty")}</button>
        </div>`
      : nothing}`;
}

/** The typed move of the whole floor, its turn, and the floor's own start view. */
function shiftRow(host: EditorHost, state: SideState, floorActions: FloorActions, floor: Floor): TemplateResult {
  const axis = (label: string, value: number, set: (v: number) => void) =>
    html`<input type="number" step="0.05" .value=${String(value)} aria-label=${label} @change=${(e: Event) => set(Number((e.target as HTMLInputElement).value) || 0)} />`;
  return html`<div class="nf-field nf-wide nf-shift" title=${host.t("floor_shift_hint")}>
    <span>${host.t("floor_shift")}</span>
    ${axis("X", state.shiftX, (v) => (state.shiftX = v))} ${axis("Z", state.shiftZ, (v) => (state.shiftZ = v))}
    <button class="nf-btn" ?disabled=${!state.shiftX && !state.shiftZ} @click=${() => floorActions.shift()}>${host.t("floor_shift_apply")}</button>
    <button class="nf-btn" title=${host.t("floor_turn_hint")} @click=${() => floorActions.turn()}>${host.t("floor_turn")}</button>
    <button class="nf-btn" title=${host.t("floor_start_view_hint")} @click=${() => floorActions.rememberView()}>${host.t("floor_start_view")}</button>
    ${floor.start_view ? html`<button class="nf-btn" title=${host.t("floor_start_view_reset")} @click=${() => host.change((_, f) => (f.start_view = null))}>↺</button>` : nothing}
    <label class="nf-check nf-wide" title=${host.t("floor_shift_all_hint")}
      ><input type="checkbox" .checked=${state.shiftAll} @change=${(e: Event) => (state.shiftAll = (e.target as HTMLInputElement).checked)} />
      ${host.t("floor_shift_all")}</label
    >
  </div>`;
}

/** What a copy of the floor takes along, and the button that makes it. */
function copyChoices(host: EditorHost, state: SideState, floorActions: FloorActions, choice: { furniture: boolean; devices: boolean; outdoor: boolean }): TemplateResult {
  const t = host.t;
  const set = (patch: Partial<typeof choice>) => (state.floorCopy = { ...choice, ...patch });
  return html`<div class="nf-form nf-wide nf-copy-floor">
    ${hint(t("floor_copy_hint"), "nf-wide")}
    ${checkField(host, t("floor_copy_furniture"), choice.furniture, (furniture) => set({ furniture }))}
    ${checkField(host, t("floor_copy_devices"), choice.devices, (devices) => set({ devices }), { title: t("floor_copy_devices_hint") })}
    ${checkField(host, t("floor_copy_outdoor"), choice.outdoor, (outdoor) => set({ outdoor }))}
    <div class="nf-actions nf-wide">
      <button class="nf-btn nf-primary" @click=${() => floorActions.duplicateFloor(choice)}>${t("floor_copy_make")}</button>
      <button class="nf-btn" @click=${() => (state.floorCopy = null)}>${t("cancel")}</button>
    </div>
  </div>`;
}

function floorForm(host: EditorHost, state: SideState, floorActions: FloorActions, floor: Floor): TemplateResult {
  const t = host.t;
  const update = (patch: Partial<Floor>) => host.change((_, f) => Object.assign(f, patch));
  const links = linkableHaFloors(host.doc, floor, host.hass?.floors);
  const lacking = unplacedAreas(host.doc, floor, host.hass?.areas);
  const haChoices: [string, string][] = [["", t("no_ha_floor")], ...links.map((f): [string, string] => [f.floor_id, f.name])];
  return html`<div class="nf-form">
    ${textField(host, t("floor_name"), floor.name, (v) => update({ name: v }), { wide: true })}
    ${numberField(host, t("elevation"), floor.elevation, (v) => update({ elevation: v }))}
    ${host.admin ? shiftRow(host, state, floorActions, floor) : nothing}
    ${numberField(host, t("height"), floor.height, (v) => update({ height: Math.max(1, v) }), 0.05, 1)}
    ${Object.keys(host.hass?.floors ?? {}).length > 0 ? selectField(host, t("ha_floor"), floor.ha_floor ?? "", haChoices, (v) => update({ ha_floor: v || null }), { wide: true }) : nothing}
    ${checkField(host, t("floor_layer"), !!floor.layer, (on) => update({ layer: on || undefined }), { title: t("floor_layer_hint") })}
    ${entityField(host, t("floor_power"), floor.power_entity ?? null, undefined, entityOptions(host.hass, (id) => id.startsWith("sensor.") && host.hass?.states[id]?.attributes.device_class === "power"), (v) => update({ power_entity: v && v !== "none" ? v : null }))}
    ${floor.power_entity ? hint(t("floor_power_hint"), "nf-wide") : nothing}
    ${floor.layer ? nothing : colorField(host, t("wall_paint_floor"), floor.wall_paint_outside, host.doc.settings.wall_paint_outside ?? DEFAULT_PAINT_OUTSIDE, (v) => update({ wall_paint_outside: v }), { floor: floor.id })}
    ${floor.layer ? nothing : selectField(host, t("wall_material_floor"), floor.wall_material_outside ?? "", [["", t("wall_material_default")], ...WALL_MATERIALS.map((m): [string, string] => [m, t(`wmat_${m}` as I18nKey)])], (v) => update({ wall_material_outside: v || null }), { wide: true })}
    ${areaRow(host, floor, floorActions, state)}
    ${host.admin && lacking.length > 0
      ? html`<div class="nf-actions nf-wide"><button class="nf-btn nf-primary" title=${t("area_rooms_hint")} @click=${() => floorActions.addAreaRooms(floor)}>${t("area_rooms", { n: lacking.length })}</button></div>`
      : nothing}
    ${host.admin
      ? html`<div class="nf-actions nf-wide">
            <button class="nf-btn" @click=${() => floorActions.moveFloor(1)}>${t("move_up")}</button>
            <button class="nf-btn" @click=${() => floorActions.moveFloor(-1)}>${t("move_down")}</button>
            <button class="nf-btn" @click=${() => (state.floorCopy = state.floorCopy ? null : { furniture: true, devices: false, outdoor: false })}>${t("floor_copy")}</button>
            <button class="nf-btn nf-danger" @click=${() => floorActions.deleteFloor()}>${t("delete_floor")}</button>
          </div>
          ${state.floorCopy ? copyChoices(host, state, floorActions, state.floorCopy) : nothing}
          <div class="nf-actions nf-wide"><button class="nf-btn" title=${t("gaps_hint")} ?disabled=${floor.rooms.length < 2} @click=${() => floorActions.closeGaps()}>${t("gaps_close")}</button>
            <button class="nf-btn" title=${t("rooms_from_walls_hint")} ?disabled=${!floor.walls?.length} @click=${() => floorActions.roomsFromWalls()}>${t("rooms_from_walls")}</button></div>
          ${state.notice ? html`<p class="nf-sub nf-wide nf-notice">${state.notice}</p>` : nothing}`
      : nothing}
  </div>`;
}

/** The "Floors" section of the side panel. */
export function renderFloors(host: EditorHost, state: SideState, floorActions: FloorActions, floor: Floor | undefined, selectedId: string | null): TemplateResult {
  return html`<section>
    <h3>${host.t("floors")}</h3>
    ${floorChips(host, state, floorActions, selectedId)} ${floor ? floorForm(host, state, floorActions, floor) : nothing}
  </section>`;
}
