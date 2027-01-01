import assert from "node:assert/strict";
import { test } from "node:test";
import { alertScope, findAlerts } from "./alerts.ts";
import { entity, hassOf, opening } from "./entities/fixtures.ts";
import { openingEntities } from "./entities/openings.ts";
import { RoomView } from "./panel/room-view.ts";
import { floorWalls } from "./geometry/walls.ts";
import { hiddenFurniture, withoutHidden } from "./entities/visibility.ts";
import { watchedEntities } from "./components/view3d/watch-list.ts";
import { connectedStairs } from "./viewer/build/stair-context.ts";
import type { HomeAssistant } from "./types.ts";
import { emptyBuilding, newFloor, openingStyle, type Building, type Furniture, type Opening, type OutdoorArea, type Room } from "./model.ts";
import { roomViewSource, roomsOnly } from "./rooms-only.ts";
import { buildFloorGeometry, stairHoles } from "./viewer/build/build.ts";
import { bucketWalls, placeOpenings, roofLimits } from "./viewer/build/placement.ts";

const room = (id: string, x0: number, x1: number): Room => ({ id, name: id, area_id: null, points: [[x0, 0], [x1, 0], [x1, 4], [x0, 4]], floor_material: "wood" });
const sofa = (id: string, x: number): Furniture => ({ id, type: "sofa", x, z: 2, rotation: 0, w: 2, d: 1, h: 0.8, variant: null });

function house(): Building {
  const b = emptyBuilding();
  const g = newFloor("g", "G", 0);
  g.rooms = [room("a", 0, 4), room("b", 4, 8), room("c", 8, 12)];
  g.furniture = [sofa("s1", 2), sofa("s2", 6), sofa("s3", 10)];
  g.placements = [{ entity_id: "light.a", x: 1, z: 1, y: null }, { entity_id: "light.c", x: 11, z: 1, y: null }];
  g.openings = [{ id: "o1", room_id: "a", edge: 0, offset: 1, width: 1, type: "door", sill: 0, height: 2, hinge: "left", leaves: 1, swing: "in", cover: null, contact: null, contact2: null, tilt: null } as never, { id: "o2", room_id: "c", edge: 0, offset: 1, width: 1, type: "door", sill: 0, height: 2, hinge: "left", leaves: 1, swing: "in", cover: null, contact: null, contact2: null, tilt: null } as never];
  g.outdoor = [{ id: "lawn", type: "lawn", points: [[0, 5], [3, 5], [3, 8]] } as OutdoorArea];
  const up = newFloor("u", "U", 3);
  up.rooms = [room("d", 0, 4)];
  b.floors = [g, up];
  return b;
}

test("only the chosen rooms stay, with their furniture, devices and openings, and no outdoor areas or roof", () => {
  const r = roomsOnly(house(), ["a", "c"]);
  assert.equal(r.floors.length, 1, "a floor without a chosen room is dropped");
  const g = r.floors[0];
  assert.deepEqual(g.rooms.map((x) => x.id), ["a", "c"]);
  assert.deepEqual(g.furniture.map((f) => f.id), ["s1", "s3"]);
  assert.deepEqual(g.placements.map((p) => p.entity_id), ["light.a", "light.c"]);
  assert.deepEqual(g.openings.map((o) => o.id), ["o1", "o2"]);
  assert.equal(g.outdoor.length, 0);
  assert.equal(r.settings.roof.type, "none");
});

test("rooms of several floors keep their floors; unknown ids are ignored; the plan itself is not changed", () => {
  const b = house();
  const r = roomsOnly(b, ["b", "d", "nope"]);
  assert.deepEqual(r.floors.map((f) => f.id), ["g", "u"]);
  assert.equal(r.floors[0].rooms.length, 1);
  assert.equal(b.floors[0].rooms.length, 3, "the original keeps all its rooms");
  assert.equal(roomsOnly(b, ["zzz"]).floors.length, 0);
});

test("a shared door is visible from either room without changing the saved opening", () => {
  const b = house();
  const floor = b.floors[0];
  const door = { ...floor.openings[0], id: "shared", room_id: "a", edge: 1, offset: 1.5 } as Opening;
  floor.openings = [door];
  const original = JSON.stringify(b);
  const view = roomsOnly(b, ["b"]).floors[0];
  assert.equal(view.openings.length, 1);
  assert.deepEqual([view.openings[0].id, view.openings[0].room_id, view.openings[0].edge, view.openings[0].offset], ["shared", "b", 3, 2.5]);
  const walls = floorWalls(view, b.settings);
  const { openings } = placeOpenings(view, walls, bucketWalls(walls).wallBucket, roofLimits());
  assert.equal(openings.length, 1, "the opening can be resolved on the reduced wall");
  assert.equal(openings[0].opening.style, "interior");
  assert.equal(roomsOnly(b, ["a", "b"]).floors[0].openings.length, 1, "no duplicate when both rooms are visible");
  assert.equal(roomsOnly(b, ["c"]).floors[0].openings.length, 0, "an unrelated room gets no opening");
  assert.equal(JSON.stringify(b), original);
});

test("a shared window survives when rooms are drawn with a gap between their faces", () => {
  const b = house();
  b.settings.rooms_as_drawn = true;
  const floor = b.floors[0];
  floor.rooms[1] = room("b", 4.2, 8);
  floor.openings = [{ ...floor.openings[0], id: "window", room_id: "a", edge: 1, offset: 1, type: "window", sill: 0.9 } as Opening];
  const view = roomsOnly(b, ["b"]).floors[0];
  assert.equal(view.openings.length, 1);
  assert.equal(view.openings[0].room_id, "b");
  const walls = floorWalls(view, b.settings);
  assert.equal(placeOpenings(view, walls, bucketWalls(walls).wallBucket, roofLimits()).openings.length, 1);
});

test("viewing a shared opening from the other room preserves its hinge and swing", () => {
  for (const type of ["door", "window"] as const) {
    for (const swing of ["in", "out"] as const) {
      const b = house();
      const floor = b.floors[0];
      floor.openings = [{ ...floor.openings[0], room_id: "a", edge: 1, offset: 1.5, type, swing } as Opening];
      const view = roomsOnly(b, ["b"]).floors[0];
      const resolve = (f: typeof floor) => {
        const walls = floorWalls(f, b.settings);
        return placeOpenings(f, walls, bucketWalls(walls).wallBucket, roofLimits()).openings[0];
      };
      const before = resolve(floor);
      const after = resolve(view);
      const hinge = (o: typeof before) => o.start.map((v, i) => v + o.axis[i] * (o.hingeAtStart ? 0 : o.width));
      const direction = (o: typeof before) => o.toRoom.map((v) => v * (type === "door" && o.opening.swing === "out" ? -1 : 1));
      assert.deepEqual(hinge(after), hinge(before), type + " hinge");
      direction(after).forEach((v, i) => assert.ok(Math.abs(v - direction(before)[i]) < 1e-6, type + " swing"));
    }
  }
});

test("stairs and stairwells crossing a room boundary remain visible from either side", () => {
  const b = house();
  const floor = b.floors[0];
  const stair = { ...sofa("stairs", 3), type: "stairs", w: 4, d: 1 };
  const well = { ...sofa("well", 5), type: "stairwell", w: 4, d: 1 };
  floor.furniture = [stair, well, sofa("unrelated", 2)];
  assert.deepEqual(roomsOnly(b, ["a"]).floors[0].furniture.map((f) => f.id), ["stairs", "well", "unrelated"]);
  assert.deepEqual(roomsOnly(b, ["b"]).floors[0].furniture.map((f) => f.id), ["stairs", "well"]);
  assert.deepEqual(roomsOnly(b, ["c"]).floors[0].furniture, []);
});

test("an upstairs room retains the opening made by stairs on a hidden lower floor", () => {
  const b = house();
  b.floors[0].furniture = [{ ...sofa("stairs", 2), type: "stairs", h: 3.2 }];
  const upper = b.floors[1];
  const view = roomsOnly(b, ["d"]);
  assert.equal(view.floors.length, 1);
  const source = roomViewSource(view.floors[0]);
  assert.ok(source);
  assert.equal(roomViewSource({ ...view.floors[0] }), source, "live view copies retain the source");
  assert.doesNotThrow(() => JSON.stringify(view), "source context stays out of saved plans");
  assert.equal(stairHoles(source.floors, source.floor).length, 1);
  assert.equal(stairHoles(view.floors, view.floors[0]).length, 0, "the reduced floors alone lose the stair");
  assert.equal(source.floor, upper);
});


test("a hidden stair on an omitted floor contributes neither steps nor its hole to a room-only view", () => {
  const b = house();
  b.floors[0].furniture = [{
    ...sofa("steps", 2), type: "stairs", h: 3.2,
    show_when: { entity: "input_boolean.steps" },
  }];
  const reduced = roomsOnly(b, ["d"]);
  const hass = (state: string) => ({ states: { "input_boolean.steps": { state } } } as unknown as HomeAssistant);
  const watches = watchedEntities({
    hass: hass("off"), building: reduced, openingLinks: new Map(), furnitureLinks: new Map(),
    needsRoomSensors: false, alertSources: null, weatherEntityId: null,
  });
  assert.ok(watches.includes("input_boolean.steps"));
  const hidden = hiddenFurniture(hass("off"), reduced);
  assert.deepEqual(hidden, ["steps"]);
  const invisible = roomViewSource(withoutHidden(reduced, hidden).floors[0])!;
  assert.deepEqual(connectedStairs(invisible.floors, invisible.floor, invisible.floor.rooms), []);
  assert.deepEqual(stairHoles(invisible.floors, invisible.floor), []);

  const visible = roomViewSource(withoutHidden(reduced, hiddenFurniture(hass("on"), reduced)).floors[0])!;
  assert.equal(connectedStairs(visible.floors, visible.floor, visible.floor.rooms).length, 1);
  assert.equal(stairHoles(visible.floors, visible.floor).length, 1);
});

test("panel switches rooms across floors and restores the original plan for editing and furnishing", () => {
  const view = new RoomView();
  const b = house();
  const select = (id?: string) => view.plan(b, id, true, "view", false, false);
  const a = select("a");
  assert.equal(select("a"), a);
  assert.deepEqual(select("b").floors[0].rooms.map(r => r.id), ["b"]);
  assert.equal(select("d").floors[0].id, "u");
  assert.equal(select(), b);
  assert.equal(select("missing"), b);
  for (const [enabled, mode, outside, furnishing] of [
    [false, "view", false, false], [true, "editor", false, false],
    [true, "view", true, false], [true, "view", false, true],
  ] as const) {
    assert.notEqual(select("a"), b);
    assert.equal(view.plan(b, "a", enabled, mode, outside, furnishing), b);
  }
  assert.equal(b.floors[0].rooms.length, 3);
  assert.notEqual(select("a"), view.plan(house(), "a", true, "view", false, false));
});

test("a shared window keeps its original blind and contact without displacing the neighbour's own links", () => {
  const b = house();
  const floor = b.floors[0];
  const areas = ["a", "b"];
  floor.rooms = floor.rooms.slice(0, 2).map((r) => ({ ...r, area_id: r.id }));
  floor.openings = [
    opening("hidden", "a", "window"),
    opening("shared", "a", "window", { edge: 1, offset: 2 }),
    opening("own", "b", "window", { edge: 2, offset: 2 }),
  ];
  const states = ["a1", "a2", "b"].flatMap((id) => [
    entity("cover." + id, "open", { device_class: "blind" }),
    entity("binary_sensor." + id, "off", { device_class: "window" }),
  ]);
  const hass = hassOf(states, Object.fromEntries(states.map(({ entity_id }) => [entity_id, { area_id: entity_id.split(".")[1][0] }])));
  const full = openingEntities(hass, [floor]);
  assert.equal(full.get("shared")?.cover, "cover.a2");
  assert.equal(full.get("shared")?.contact, "binary_sensor.a2");
  assert.equal(full.get("own")?.contact, "binary_sensor.b");
  const view = new RoomView();
  for (const id of areas) {
    const plan = view.plan(b, id, true, "view", false, false);
    const links = openingEntities(hass, plan.floors);
    assert.deepEqual(links.get("shared"), full.get("shared"));
    assert.deepEqual(links.get("own"), id === "b" ? full.get("own") : undefined);
    assert.equal(links.has("hidden"), id === "a");
  }
});

test("free-wall openings follow the retained wall even when room_id names the wall or another room", () => {
  const b = house();
  const floor = b.floors[0];
  floor.walls = [{ id: "partition", a: [2, 0.5], b: [2, 3.5] }];
  const contact = "binary_sensor.partition";
  floor.openings = [
    opening("door", "partition", "door", { wall: "partition", edge: 0, offset: 0.75, sill: 0, contact }),
    opening("window", "b", "window", { wall: "partition", edge: 0, offset: 2.25 }),
  ];
  const hass = hassOf([entity(contact, "off", { device_class: "door" })]);
  const original = JSON.stringify(b);
  const a = roomsOnly(b, ["a"]).floors[0];
  const other = roomsOnly(b, ["b"]).floors[0];
  for (const f of [floor, a]) {
    const walls = floorWalls(f, b.settings);
    const { openings } = placeOpenings(f, walls, bucketWalls(walls).wallBucket, roofLimits());
    assert.deepEqual(openings.map(({ opening }) => opening.id), ["door", "window"]);
    assert.equal(openingEntities(hass, [f]).get("door")?.contact, contact);
  }
  assert.deepEqual(a.openings, floor.openings);
  assert.deepEqual(other.walls, []);
  assert.deepEqual(other.openings, []);
  assert.equal(openingEntities(hass, [other]).has("door"), false);
  assert.equal(JSON.stringify(b), original);
});

for (const style of [undefined, "standard"] as const) {
  test(`automatic door style (${style ?? "unset"}) survives isolation from either side without changing the saved door`, () => {
    const b = house();
    const floor = b.floors[0];
    floor.openings = [
      opening("shared", "a", "door", { edge: 1, offset: 2, sill: 0, style }),
      opening("outside", "a", "door", { sill: 0 }),
      opening("explicit", "b", "door", { style: "glass", sill: 0 }),
    ];
    const original = JSON.stringify(b);
    const styles = (f: typeof floor) => {
      const walls = floorWalls(f, b.settings);
      const { openings } = placeOpenings(f, walls, bucketWalls(walls).wallBucket, roofLimits());
      return Object.fromEntries(openings.map(({ opening, exterior }) => [opening.id, openingStyle(opening, exterior)]));
    };
    assert.deepEqual(styles(floor), { shared: "interior", outside: "front", explicit: "glass" });
    assert.deepEqual(styles(roomsOnly(b, ["a"]).floors[0]), { shared: "interior", outside: "front" });
    assert.deepEqual(styles(roomsOnly(b, ["b"]).floors[0]), { shared: "interior", explicit: "glass" });
    assert.equal(JSON.stringify(b), original);
  });
}

test("only notes inside the selected rooms reach the viewer and the full plan retains all notes", () => {
  const b = house();
  const notes = ["a", "b", "outside"].map((id, i) => ({ id, text: id, x: [1, 6, 14][i], z: 2, photo: "image:" + id }));
  b.floors[0].notes = notes;
  const view = new RoomView();
  const select = (id?: string) => view.plan(b, id, true, "view", false, false).floors[0].notes;
  assert.deepEqual(select("a"), [notes[0]]);
  assert.deepEqual(select("b"), [notes[1]]);
  assert.deepEqual(roomsOnly(b, ["a", "b"]).floors[0].notes, notes.slice(0, 2));
  assert.equal(select(), notes);
});

test("free-wall openings keep their original sill and head even when the room setting their level is hidden", () => {
  for (const floor_offset of [0.4, -0.4, 0]) {
    const b = house();
    const floor = b.floors[0];
    floor.rooms[1].floor_offset = floor_offset;
    floor.walls = [{ id: "partition", a: [2, 0.5], b: [2, 3.5] }];
    floor.openings = [
      opening("window", "b", "window", { wall: "partition", offset: 0.75, sill: 0.7, height: 1 }),
      opening("door", "b", "door", { wall: "partition", offset: 2.25, sill: 0, height: 2 }),
    ];
    const original = JSON.stringify(b);
    for (const f of [floor, roomsOnly(b, ["a"]).floors[0]]) {
      const walls = floorWalls(f, b.settings);
      const { openings } = placeOpenings(f, walls, bucketWalls(walls).wallBucket, roofLimits());
      assert.equal(openings.length, 2);
      for (const { opening, sill, top } of openings) {
        const expected = floor_offset + (opening.id === "window" ? 0.7 : 0);
        assert.equal(sill, expected);
        assert.ok(Math.abs(top - expected - opening.height) < 1e-6);
      }
    }
    assert.equal(JSON.stringify(b), original);
  }
});

test("panel isolation keeps alarms on the same and other floors live without widening a room card", () => {
  const b = house();
  const smoke = "binary_sensor.smoke";
  const water = "binary_sensor.water";
  const window = "binary_sensor.window";
  b.floors[0].rooms[1].area_id = "kitchen";
  b.floors[1].rooms[0].area_id = "bath";
  b.floors[1].openings = [opening("hidden", "d", "window", { contact: window })];
  b.settings.rain_sensor = "binary_sensor.rain";
  b.settings.contact_warning = false;
  const hass = hassOf([
    entity(smoke, "off", { device_class: "smoke" }),
    entity(water, "off", { device_class: "moisture" }),
    entity(window, "off", { device_class: "window" }),
    entity("binary_sensor.rain", "on"),
  ], { [smoke]: { area_id: "kitchen" }, [water]: { area_id: "bath" } });
  const plan = new RoomView().plan(b, "a", true, "view", false, false);
  const links = openingEntities(hass, plan.floors);
  const panel = alertScope(hass, plan, links, null, b);
  const card = alertScope(hass, plan, links);
  const watched = (scope: typeof panel) => watchedEntities({
    hass, building: plan, openingLinks: scope.links, furnitureLinks: new Map(),
    needsRoomSensors: false, alertSources: scope.sources, weatherEntityId: null,
  });
  const warnings = (scope: typeof panel) => findAlerts(hass, scope.building, scope.sources, scope.links);
  assert.equal(links.has("hidden"), false);
  assert.deepEqual(warnings(panel), []);
  for (const id of [smoke, water, window]) {
    assert.ok(watched(panel).includes(id));
    assert.ok(!watched(card).includes(id));
    hass.states[id] = { ...hass.states[id], state: "on" };
  }
  assert.deepEqual(warnings(panel).map((a) => [a.kind, a.roomId]), [["smoke", "b"], ["water", "d"], ["window_rain", "d"]]);
  assert.deepEqual(warnings(card), []);
  for (const id of [smoke, water, window]) hass.states[id] = { ...hass.states[id], state: "off" };
  assert.deepEqual(warnings(panel), []);
});

test("shared openings retain their vertical span, wall profile and interior status on either side", () => {
  for (const profile of ["ceiling", "low", "slope", "normal"]) {
    const b = house();
    const f = b.floors[0];
    const a = f.rooms[0];
    a.floor_offset = -0.4;
    f.rooms[1].floor_offset = 0.3;
    if (profile === "ceiling") a.ceiling = 1.8;
    if (profile === "low") a.wall_heights = [null, 1.7];
    if (profile === "slope") {
      a.wall_heights = [null, 1.5];
      a.wall_slopes = [null, 2.4];
    }
    f.openings = [
      opening("door", "a", "door", { edge: 1, offset: 1, sill: 0, height: 2.4 }),
      opening("window", "b", "window", { edge: 3, offset: 1, sill: 0.7, height: 1.3 }),
    ];
    const render = (floor: typeof f) => buildFloorGeometry(floor, b.settings.wall_exterior, b.settings.wall_interior);
    const geometry = (floor: typeof f) => render(floor).openings.map((o) => [o.opening.id, o.sill, o.top, o.exterior]);
    const full = geometry(f);
    assert.equal(full.length, 2);
    assert.equal(full[0][1], -0.4);
    for (const id of ["a", "b"]) {
      const view = roomsOnly(b, [id]).floors[0];
      assert.deepEqual(geometry(view), full, profile + " / " + id);
      const walls = floorWalls(view, b.settings);
      assert.equal(walls.length, 4);
      const shared = walls.find((w) => w.sources.length === 2 && w.sources.some((s) => s.room_id === "a"))!;
      const { buckets, wallBucket } = bucketWalls(walls, view);
      assert.equal(Math.sign(buckets[wallBucket.get(shared)!]![0]), id === "a" ? 1 : -1);
    }
  }
});

test("a free wall close to the room boundary keeps the opening direction and hinge", () => {
  const b = house();
  const floor = b.floors[0];
  floor.walls = [{ id: "partition", a: [3.9, 3.8], b: [3.9, 0.2] }];
  floor.openings = [opening("door", "partition", "door", { wall: "partition", sill: 0 })];
  const draw = (f: typeof floor) => buildFloorGeometry(f, b.settings.wall_exterior, b.settings.wall_interior).openings[0];
  const before = draw(floor);
  const after = draw(roomsOnly(b, ["a"]).floors[0]);
  assert.deepEqual(after.toRoom, before.toRoom);
  assert.equal(after.hingeAtStart, before.hingeAtStart);
});

test("an open edge set on the hidden side does not become a solid exterior wall", () => {
  const b = house();
  b.floors[0].rooms[1].wall_heights = [null, null, null, 0];
  const view = roomsOnly(b, ["a"]).floors[0];
  const geo = buildFloorGeometry(view, b.settings.wall_exterior, b.settings.wall_interior);
  assert.equal(geo.walls2d.length, 3);
  assert.deepEqual(geo.openRooms, []);
});
