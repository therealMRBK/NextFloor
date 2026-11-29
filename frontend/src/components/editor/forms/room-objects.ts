// The objects of a room: furniture, lamps and devices standing inside it, as a list to pick from (a click selects the item
// exactly like a click in the plan, which is the way to reach small or covered pieces).

import { html, nothing, type TemplateResult } from "lit";
import { furnitureName } from "../../../furniture-names.ts";
import { isLamp, pointInPolygon, type Floor, type Furniture, type Room } from "../../../model.ts";
import type { EditorHost } from "../host.ts";
import type { SideState } from "../side-state.ts";

/** What the list makes the editor do. */
export interface RoomObjectActions {
  select(furnitureId: string): void;
}

/** The furniture of a floor whose centre lies inside the room, in a stable order: by name, then by id. */
export function objectsInRoom(floor: Floor, room: Room, label: (f: Furniture) => string): Furniture[] {
  return floor.furniture
    .filter((f) => pointInPolygon([f.x, f.z], room.points))
    .sort((a, b) => label(a).localeCompare(label(b), undefined, { numeric: true }) || a.id.localeCompare(b.id));
}

/** The name an item is listed under: its own name, or the name of its type. */
export function objectLabel(host: EditorHost, f: Furniture): string {
  return f.name?.trim() || furnitureName(host.hass, f.type);
}

/** Whether an item has a Home Assistant entity linked (the badge in the list). */
export const isLinked = (f: Furniture): boolean => !!f.entity || !!f.state_entity;

export type ObjectFilter = "all" | "linked" | "unlinked" | "lamps";

/** The items that match the typed text (name or type) and the chosen filter (#180). */
export function filterObjects(items: readonly Furniture[], query: string, filter: ObjectFilter, label: (f: Furniture) => string): Furniture[] {
  const q = query.trim().toLowerCase();
  return items.filter(
    (f) =>
      (!q || label(f).toLowerCase().includes(q) || f.type.toLowerCase().includes(q)) &&
      (filter === "all" || (filter === "linked" ? isLinked(f) : filter === "unlinked" ? !isLinked(f) : isLamp(f.type))),
  );
}

/** A search field and a filter appear from this many objects on; a short list is read at a glance. */
const SEARCH_FROM = 6;

/** The list of the room's objects, or nothing when the room has none. */
export function renderRoomObjects(host: EditorHost, state: SideState, floor: Floor | null, room: Room, actions: RoomObjectActions): TemplateResult | typeof nothing {
  if (!floor) return nothing;
  const label = (f: Furniture) => objectLabel(host, f);
  const all = objectsInRoom(floor, room, label);
  if (all.length === 0) return nothing;
  const searching = all.length >= SEARCH_FROM;
  const items = searching ? filterObjects(all, state.objectQuery, state.objectFilter, label) : all;
  const filters: [ObjectFilter, string][] = [
    ["all", host.t("room_objects_all")],
    ["linked", host.t("room_objects_with")],
    ["unlinked", host.t("room_objects_unlinked")],
    ["lamps", host.t("room_objects_lamps")],
  ];
  return html`<h3>${host.t("room_objects")} <span class="nf-muted">(${items.length === all.length ? all.length : `${items.length}/${all.length}`})</span></h3>
    ${searching
      ? html`<div class="nf-objects-find">
          <input class="nf-search" type="search" .value=${state.objectQuery} placeholder=${host.t("room_objects_search")} aria-label=${host.t("room_objects_search")} @input=${(e: Event) => (state.objectQuery = (e.target as HTMLInputElement).value)} />
          <div class="nf-lib-chips" role="group" aria-label=${host.t("room_objects_filter")}>
            ${filters.map(([v, text]) => html`<button class="nf-chip nf-lib-chip" aria-pressed=${state.objectFilter === v} @click=${() => (state.objectFilter = v)}>${text}</button>`)}
          </div>
        </div>`
      : nothing}
    <div class="nf-room-list">
      ${items.map(
        (f) => html`<div class="nf-row nf-dev-row">
          <button class="nf-dev-name" title=${f.id} @click=${() => actions.select(f.id)}>
            <span>${objectLabel(host, f)}${f.name?.trim() ? html`<small class="nf-muted"> · ${furnitureName(host.hass, f.type)}</small>` : nothing}</span>
          </button>
          ${isLinked(f) ? html`<span class="nf-muted" title=${host.t("room_objects_linked")} aria-label=${host.t("room_objects_linked")}>⚡</span>` : nothing}
          ${f.locked ? html`<span class="nf-muted" aria-label=${host.t("room_objects_locked")} title=${host.t("room_objects_locked")}>🔒</span>` : nothing}
        </div>`,
      )}
    </div>`;
}
