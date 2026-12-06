import type { FurnitureColors } from "./furniture-colors.ts";
import type { OwnLook, Theme } from "./themes.ts";
// Configuration of the dashboard card, shared by the card and its visual editor (a bundle of its own).

import type { MarkerKind } from "./entities/kinds.ts";
import type { StartView } from "./model.ts";
import type { Quality, WallMode } from "./viewer/viewer3d.ts";

export interface CardConfig {
  type: string;
  floor?: string;
  /** Start in this room (its id from the editor): a display for one room, e.g. for the kids. */
  room?: string;
  /** A start view of this card's own (theta, phi, radius and target as the editor shows them); default: the plan's. */
  start_view?: StartView;
  height?: number;
  walls?: WallMode;
  /** Solid walls in their paint (outside, inside, per room) instead of glass. */
  solid_walls?: boolean;
  /** Pull floors apart in the house view (default true). */
  explode?: boolean;
  /** The roof lifts and fades while zooming in (default true); false keeps it on the house. */
  roof_fade?: boolean;
  quality?: Quality;
  /** Show the performance display (frames per second, draw calls). */
  stats?: boolean;
  /** HTML markers: none | important (default) | all. */
  markers?: "none" | "important" | "all";
  /** Outside the opened room only markers of these kinds show (absent: the same as in the room). */
  markers_outside?: MarkerKind[];
  /** How light markers look: standard (icon and brightness), compact (only the brightness), minimal (a dot); auto (default): the plan setting. */
  light_markers?: "auto" | "standard" | "compact" | "minimal";
  /** Devices are switched by a tap only in the opened room; elsewhere a tap opens the floor or room (a long press still acts). */
  tap_in_room?: boolean;
  /** What a double tap on a room switches: auto (the plan setting, default), area, plan or off (#62). */
  room_double_tap?: "auto" | "area" | "plan" | "off";
  /** Every device with an own name shows it under its marker (#156). */
  marker_names?: boolean;
  /** The star with the central menu: all lights / blinds of the floor or house and the favourites (default true, #145). */
  central?: boolean;
  /** Own buttons in the central menu (replace the ones set in the editor): label, icon, action, target, data (D143). */
  buttons?: { label: string; icon?: string; action: "navigate" | "more_info" | "service" | "fire_dom_event"; target?: string; data?: Record<string, unknown> }[];
  /** Heatmap of the rooms: none | temperature | humidity | co2. */
  heatmap?: "none" | "temperature" | "humidity" | "co2";
  /** Look: any of the looks, or "auto" (auto_day above the horizon, auto_night after sunset). */
  theme?: "auto" | Theme;
  /** The look "auto" uses while the sun is up (default day), like the panel's setting. */
  auto_day?: Theme;
  /** The look "auto" uses after sunset (default neon). */
  auto_night?: Theme;
  /** A clock in a corner of the view (default none). */
  clock?: "none" | "top_left" | "top_right" | "bottom_left" | "bottom_right";
  /** The 🔒 button that locks the camera on this device (default shown). */
  lock_button?: boolean;
  /** The 🚶 button that walks through the house at eye level (default shown). */
  walk_button?: boolean;
  /** The ⏪ button that replays the last day or week (default shown). */
  time_travel?: boolean;
  /** Accent colour for the neon look and the card's chips ("#rrggbb"); leave out for the stock cyan. */
  accent?: string;
  /** Furniture colours of this card per role, on top of the house-wide ones (#82). */
  furniture_colors?: FurnitureColors;
  /** The card's own colours for the own look (theme: own), on top of the house's (#82). */
  own_look?: OwnLook;
  /** Energy values at the top (default true). */
  energy?: boolean;
  /** Power flow lines always on or off; without it the card has its own switch. */
  flows?: boolean;
  /** The live cards (energy balance, car, media) always on or off; without it the card has its own switch. */
  holograms?: boolean;
  /** Tapping a room opens its details (lights, blinds, cameras); default true. "folded": it opens with only its header (#278). */
  room_panel?: boolean | "open" | "folded";
  /** Only these facts in the header of the room panel (absent: all of them, #278). */
  room_panel_facts?: RoomFact[];
  /** Fill the screen below the dashboard header instead of a fixed height. */
  fill?: boolean;
  /** Switches in the card: all (true) or a list of walls, floors, temperature, humidity, co2. */
  controls?: boolean | CardControl[];
  /** Start with every bar and overlay hidden (the eye button brings them back); false shows the eye, hidden by default. */
  controls_hidden?: boolean;
  /** Hide every bar and overlay after this many seconds without a touch; a touch shows them again. */
  controls_hide_after?: number;
  /** Room names in 3D (default true). */
  room_names?: boolean;
  /** The names under devices and markers in 3D (default true). */
  device_names?: boolean;
  /** Sun shadows and sky light in the realistic look (default true; off saves a lot of work on tablets). */
  sun_shadows?: boolean;
  /** An opened floor with the floors below it dimmed (default), stacked, or on its own. */
  floor_stack?: "dim" | "stacked" | "single";
  /** A button for full screen (hides the dashboard around the card). */
  fullscreen_button?: boolean;
  /** A button that opens another dashboard or view (its path, e.g. "/lovelace/home"), with an optional label. */
  dashboard?: string;
  dashboard_label?: string;
  /** Small pictures of the floors to switch between them (default: on without a start floor). */
  floor_thumbs?: boolean;
  /** Start with the floor pictures folded to small floor buttons; the arrow at their edge still opens them (default off). */
  floor_thumbs_folded?: boolean;
  /** A row of buttons, one per room, to open a room straight from the card (default off); "current": one button with the open room (or the floor), a tap lists the rooms (#278). */
  room_buttons?: boolean | "current";
  /** Warnings (smoke, water, alarm, window in the rain) as pulsing rooms and a banner (default true). */
  alerts?: boolean;
  /** Jump to the room of a new warning (default false). */
  alert_jump?: boolean;
  /** Scene and script chips of the selected room (default true). */
  scenes?: boolean;
  /** How opaque the see-through walls are, 0 … 100 % (default 20). */
  glass_walls?: number;
  /** The plan's own sensors at the top of the card (default true). */
  sensor_bar?: boolean;
  /** The star menu (favourites) stands open from the start, a size larger (default false). */
  central_open?: boolean;
  /** Switching floors keeps the camera's side, height and distance (default false). */
  keep_camera?: boolean;
  /** Easy to read: stronger contrast and larger text, for wall tablets (default false). */
  readable?: boolean;
  /** View only: nothing in the card switches or changes a device, so an accidental touch does no harm (#156). */
  view_only?: boolean;
  /** Only the floor plan: no furniture (devices and their pins stay). */
  plain?: boolean;
  /** A short right click goes one step back (off by default). */
  right_back?: boolean;
  /** Only these rooms (their ids) with what stands in them; the card cannot leave them. */
  rooms?: string[];
  /** The name of a card template (Settings → Card templates) whose options this card takes, its own ones winning. */
  template?: string;
  /** The "Today" card with the day's appointments and bins (default true). */
  today?: boolean;
  /** How much closer the fitted views come, 0.6 … 2.5 (default 1). */
  zoom?: number;
  /** Announcements (action nextfloor.announce) show and speak on this card (default true). */
  announcements?: boolean;
  /** The name of this screen, for announcements meant for some screens only (default: the name set in the panel on this device). */
  screen_name?: string;
  /** Weather outside the house: rain, snow, fog, clouds, sun and moon (default on). */
  weather?: boolean;
  /** The weather entity to use (default: the first one). */
  weather_entity?: string;
  /** How much rain, hail and snow falls, 0.1 … 1 (default 1, as much as the weather says). */
  weather_density?: number;
  /** Kiosk: seconds without a touch after which the card returns to its start view (0 = never). */
  idle_return?: number;
  /** Kiosk: dim at night – "off", "sun" (sun.sun below the horizon) or a time range "22:00-06:00". */
  night?: string;
  /** Kiosk: after the idle return, turn the view slowly by itself until the next touch. */
  idle_orbit?: boolean;
}

export const CARD_CONTROLS = ["walls", "floors", "temperature", "humidity", "co2"] as const;
export type CardControl = (typeof CARD_CONTROLS)[number];

/** The facts in the header of the room panel; sun, comfort, air and circuits are the ids of the plan's room_facts_off too. */
export const ROOM_FACTS = ["temperature", "humidity", "power", "windows", "presence", "battery", "circuits", "sun", "air", "comfort", "energy", "sun_year", "curve"] as const;
export type RoomFact = (typeof ROOM_FACTS)[number];
