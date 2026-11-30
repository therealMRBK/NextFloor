import assert from "node:assert/strict";
import { test } from "node:test";
import type { HomeAssistant } from "../types.ts";
import { emptyBuilding, newFloor } from "../model.ts";
import { appColor, isLive, mediaNow, multiroom, SOUND_CLIP_MAX, soundClip } from "./media.ts";

const at = { floorId: "eg", x: 1, y: 1, z: 1 };
function hass(states: Record<string, { state: string; attributes: Record<string, unknown> }>): HomeAssistant {
  return {
    language: "de",
    connection: {} as HomeAssistant["connection"],
    callWS: async () => undefined as never,
    callService: async () => undefined,
    areas: {},
    devices: {},
    entities: {},
    states: Object.fromEntries(Object.entries(states).map(([id, s]) => [id, { entity_id: id, ...s }])),
  };
}

test("players in the plan with what they play, in their app's colour", () => {
  const h = hass({
    "media_player.kueche": { state: "playing", attributes: { media_title: "Song", media_artist: "Band", app_name: "Spotify", volume_level: 0.4, group_members: ["media_player.kueche", "media_player.bad"] } },
    "media_player.bad": { state: "playing", attributes: { media_title: "Song", app_name: "Spotify" } },
    "media_player.tv": { state: "paused", attributes: { app_name: "Netflix" } },
    "light.x": { state: "on", attributes: {} },
  });
  const list = mediaNow(h, [
    { entity: "media_player.kueche", name: "Küche", at },
    { entity: "media_player.kueche", name: "doppelt", at },
    { entity: "media_player.bad", name: "Bad", at },
    { entity: "media_player.tv", name: "TV", at },
    { entity: "light.x", name: "Licht", at },
  ]);
  assert.deepEqual(list.map((m) => m.entity), ["media_player.kueche", "media_player.bad", "media_player.tv"]);
  assert.equal(list[0].title, "Song");
  assert.equal(list[0].volume, 0.4);
  assert.deepEqual(list[0].color, appColor("Spotify"));
  assert.equal(list[2].playing, false);
  assert.deepEqual(list[0].group, ["media_player.bad"]);
  assert.equal(multiroom(list).length, 1);
  assert.deepEqual(appColor("Netflix"), [229, 9, 20]);
  assert.deepEqual(appColor(null), appColor("Unbekannt"));
});

test("a TV that is 'on' with a channel counts as live, without one it does not", () => {
  assert.equal(isLive({ state: "on", attributes: { media_title: "ITV1 HD" } }), true);
  assert.equal(isLive({ state: "on", attributes: { source: "HDMI 1" } }), true);
  assert.equal(isLive({ state: "on", attributes: {} }), false);
  assert.equal(isLive({ state: "paused", attributes: { media_title: "x" } }), false);
  assert.equal(isLive({ state: "playing", attributes: {} }), true);
});

test("a player keeps the ring size its furniture or marker asks for, 1 when it sets none (#94)", () => {
  const h = hass({ "media_player.dot": { state: "playing", attributes: {} }, "media_player.show": { state: "playing", attributes: {} } });
  const list = mediaNow(h, [
    { entity: "media_player.dot", name: "Dot", at, rings: 0 },
    { entity: "media_player.show", name: "Show", at },
  ]);
  assert.deepEqual(list.map((m) => m.rings), [0, 1]);
});

test("a speaker's sound rings are cut at the room it stands in; outside every room or in a very jagged room they spread freely", () => {
  const b = emptyBuilding();
  const floor = newFloor("eg", "EG", 0);
  b.floors = [floor];
  const living = { id: "living", points: [[0, 0], [5, 0], [5, 4], [0, 4]] as [number, number][] };
  const office = { id: "office", points: [[5, 0], [9, 0], [9, 4], [5, 4]] as [number, number][] };
  floor.rooms = [living, office] as never;
  const on = (x: number, z: number, floorId = floor.id) => ({ floorId, x, z, y: 1 });
  assert.deepEqual(soundClip(b, on(2, 3)), living.points);
  assert.deepEqual(soundClip(b, on(7, 1)), office.points);
  assert.equal(soundClip(b, on(12, 1)), undefined, "outside every room");
  assert.equal(soundClip(b, on(2, 3, "other")), undefined, "another floor");
  const jagged = Array.from({ length: SOUND_CLIP_MAX + 1 }, (_, i) => {
    const a = (i / (SOUND_CLIP_MAX + 1)) * Math.PI * 2;
    return [20 + Math.cos(a) * 3, 20 + Math.sin(a) * 3] as [number, number];
  });
  floor.rooms = [{ id: "round", points: jagged }] as never;
  assert.equal(soundClip(b, on(20, 20)), undefined, "too many corners for the shader");
});
