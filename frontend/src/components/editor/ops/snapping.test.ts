import assert from "node:assert/strict";
import { test } from "node:test";
import { box } from "../../../entities/fixtures.ts";
import { generateWalls } from "../../../geometry/walls.ts";
import { wallAxisLine } from "./items.ts";
import { excludeOpeningEdges, freeWallOpeningGeometry, insideFreeWallOpening, snapToPlan, visibleFreeWallEdges } from "./snapping.ts";

const options = (extra = {}) => ({ rooms: [box("a", 0, 0, 4, 3)], grid: 0.1, reach: 0.2, ...extra });

test("a point near a corner of a room lands on it and shows the guide", () => {
  const snapped = snapToPlan([4.05, 0.08], options());
  assert.deepEqual(snapped.point, [4, 0]);
  assert.deepEqual(snapped.guides, { point: [4, 0] });
});

test("a point near a wall lands on it, so walls can meet in a T", () => {
  const snapped = snapToPlan([2.04, 3.1], options());
  assert.deepEqual(snapped.point, [2, 3]);
  assert.deepEqual(snapped.guides.point, [2, 3]);
});

test("far from everything the point lands on the grid", () => {
  const snapped = snapToPlan([7.04, 8.97], options());
  assert.deepEqual(snapped.point, [7, 9]);
  assert.deepEqual(snapped.guides, {});
});

test("a point is lined up with the x or z of a corner along that axis only", () => {
  const snapped = snapToPlan([4.12, 8.07], options({ rooms: [box("a", 0, 0, 4, 3)] }));
  assert.equal(snapped.point[0], 4);
  assert.equal(snapped.point[1], 8.1);
  assert.deepEqual(snapped.guides, { x: 4 });
});

test("the room being moved is not something to snap to, and free placement is up to the caller", () => {
  const moving = snapToPlan([4.05, 0.08], options({ skip: { roomId: "a" } }));
  assert.deepEqual(moving.point, [4, 0.1]);
  const oneCorner = snapToPlan([4.05, 0.08], options({ skip: { roomId: "a", index: 1 } }));
  assert.deepEqual(oneCorner.guides.point ?? null, null, "the corner skipped; the wall next to it is still near");
});

test("walls along an axis are held to the grid when snapped to", () => {
  const snapped = snapToPlan([2.37, 3.12], options({ grid: 0.5, reach: 0.3 }));
  assert.deepEqual(snapped.point, [2.5, 3]);
});

// a room with a slanting wall from (4, 2) to (2, 4): its line runs on as x + z = 6 (#252)
const slanted = (extra = {}) => ({ rooms: [{ ...box("a", 0, 0, 4, 4), points: [[0, 0], [4, 0], [4, 2], [2, 4], [0, 4]] as [number, number][] }], grid: 0.1, reach: 0.2, extend: true, ...extra });

test("drawing near where a slanting wall would run on lands on that line and shows it (#252)", () => {
  const snapped = snapToPlan([5.06, 1.03], slanted());
  assert.deepEqual(snapped.point, [5.015, 0.985]);
  assert.deepEqual(snapped.guides, { lines: [[[4, 2], [2, 4]]] });
});

test("where that line crosses the line through other corners, the point lands on the crossing (#252)", () => {
  const snapped = snapToPlan([6.08, 0.05], slanted());
  assert.deepEqual(snapped.point, [6, 0]);
  assert.deepEqual(snapped.guides, { point: [6, 0], lines: [[[4, 2], [2, 4]]], z: 0 });
});

test("lines run on only when asked, and not from the walls at the corner being dragged (#252)", () => {
  assert.deepEqual(snapToPlan([5.06, 1.03], slanted({ extend: false })).point, [5.1, 1]);
  assert.deepEqual(snapToPlan([5.06, 1.03], slanted({ skip: { roomId: "a", index: 2 } })).point, [5.1, 1]);
  assert.deepEqual(snapToPlan([5.06, 1.03], slanted({ skip: { roomId: "a", index: 0 } })).point, [5.015, 0.985], "other corners of the same room keep their lines");
});

// #252: a free wall's end is a corner too: its height (z) and its x line up a new wall, though no room corner is there
const wall = (id: string, a: [number, number], b: [number, number]) => ({ id, a, b });
const outlineAreas = (walls: ReturnType<typeof generateWalls>["walls"]) => walls.map((item) => ({ wallId: item.free ?? item.id, footprint: item.footprint, free: !!item.free }));
const outlineEdges = (walls: ReturnType<typeof generateWalls>["walls"]) => visibleFreeWallEdges(outlineAreas(walls).filter((area) => walls.some((item) => item.free === area.wallId)), outlineAreas(walls));
const areaOutlineEdges = (walls: ReturnType<typeof generateWalls>["walls"]) => {
  const areas = outlineAreas(walls);
  const freeIds = new Set(areas.filter((area) => area.free).map((area) => area.wallId));
  return visibleFreeWallEdges(areas, areas).filter((edge) => !freeIds.has(edge.wallId));
};
const upper = wall("up", [0, 0], [0, 3]);

test("a free wall's free end gives the line through it to line up with (#252)", () => {
  const snapped = snapToPlan([-1.04, 3.08], { rooms: [], walls: [upper], grid: 0.1, reach: 0.2 });
  assert.deepEqual(snapped.point, [-1, 3]);
  assert.deepEqual(snapped.guides, { z: 3 });
});

test("near the end itself it lands on it, and a dragged wall's own ends are skipped (#252)", () => {
  assert.deepEqual(snapToPlan([0.05, 3.05], { rooms: [], walls: [upper], grid: 0.1, reach: 0.2 }).guides, { point: [0, 3] });
  assert.deepEqual(snapToPlan([0.04, 3.08], { rooms: [], walls: [upper], skipWall: { id: "up", end: "b" }, grid: 0.1, reach: 0.2 }).guides, { x: 0 });
});

test("the temporary ruler snaps to a free wall's edge without changing other tools", () => {
  const rail = wall("rail", [0, 0], [4, 2]);
  const input = { rooms: [], walls: [rail], grid: 0.1, reach: 0.2 };
  const ordinary = snapToPlan([2, 1.12], input);
  assert.deepEqual(ordinary.point, [2, 1.1]);
  const ruler = snapToPlan([2, 1.12], { ...input, wallEdges: [{ wallId: rail.id, a: rail.a, b: rail.b }] });
  assert.ok(Math.abs(ruler.point[0] - 2.048) < 0.002);
  assert.ok(Math.abs(ruler.point[1] - 1.024) < 0.002);
  assert.deepEqual(ruler.guides.point, ruler.point);
});

test("the temporary ruler snaps to a crossing of free walls", () => {
  const walls = [wall("horizontal", [0, 0], [4, 0]), wall("vertical", [2, -2], [2, 2])];
  const wallEdges = [
    { wallId: "horizontal", a: [0, -0.1] as [number, number], b: [4, -0.1] as [number, number] },
    { wallId: "horizontal", a: [0, 0.1] as [number, number], b: [4, 0.1] as [number, number] },
    { wallId: "vertical", a: [2.1, -2] as [number, number], b: [2.1, 2] as [number, number] },
    { wallId: "vertical", a: [1.9, -2] as [number, number], b: [1.9, 2] as [number, number] },
  ];
  assert.deepEqual(snapToPlan([2.12, -0.07], { rooms: [], walls, wallEdges, grid: 0.1, reach: 0.2 }), {
    point: [2.1, -0.1],
    guides: { point: [2.1, -0.1] },
  });
});

test("the ruler prefers the exact room wall over a nearby free wall edge", () => {
  const rail = wall("rail", [0, 0.15], [4, 0.15]);
  assert.deepEqual(snapToPlan([2, 0], {
    rooms: [box("room", 0, 0, 4, 3)],
    walls: [rail],
    wallEdges: [{ wallId: rail.id, a: [0, 0.15], b: [4, 0.15] }],
    grid: 0.1,
    reach: 0.2,
  }), { point: [2, 0], guides: { point: [2, 0] } });
});

test("undefined ruler edges preserve free-wall endpoint snapping in other tools", () => {
  assert.deepEqual(snapToPlan([0.04, 3.08], {
    rooms: [],
    walls: [upper],
    wallEdges: undefined,
    grid: 0.1,
    reach: 0.2,
  }), { point: [0, 3], guides: { point: [0, 3] } });
});

test("a free wall outside snapping range does not change the ruler's room-corner priority", () => {
  const rail = wall("far", [8, 8], [10, 8]);
  assert.deepEqual(snapToPlan([0.08, 0.04], {
    rooms: [box("room", 0, 0, 4, 3)],
    walls: [rail],
    wallEdges: [{ wallId: rail.id, a: [8, 7.9], b: [10, 7.9] }],
    grid: 0.1,
    reach: 0.2,
  }), { point: [0, 0], guides: { point: [0, 0] } });
  assert.deepEqual(snapToPlan([0.12, 0], {
    rooms: [box("room", 0, 0, 4, 3)],
    walls: [rail],
    wallEdges: [{ wallId: rail.id, a: [8, 7.9], b: [10, 7.9] }],
    grid: 0.1,
    reach: 0.2,
  }), { point: [0, 0], guides: { point: [0, 0] } });
});

test("the temporary ruler measures to a visible wall end cap instead of the centre line", () => {
  const wallEdges = [
    { wallId: "wall", a: [0, -0.1] as [number, number], b: [4, -0.1] as [number, number] },
    { wallId: "wall", a: [0, 0.1] as [number, number], b: [4, 0.1] as [number, number] },
    { wallId: "wall", a: [0, -0.1] as [number, number], b: [0, 0.1] as [number, number] },
    { wallId: "wall", a: [4, -0.1] as [number, number], b: [4, 0.1] as [number, number] },
  ];
  assert.deepEqual(snapToPlan([-0.08, 0], { rooms: [], walls: [wall("wall", [0, 0], [4, 0])], wallEdges, grid: 0.1, reach: 0.2 }), {
    point: [0, 0],
    guides: { point: [0, 0] },
  });
});

test("the ruler snaps to the visible corners of a single free wall", () => {
  const rail = wall("rail", [0, 0], [4, 0]);
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, [rail]).walls;
  const input = { rooms: [], walls: [rail], wallEdges: outlineEdges(rendered), grid: 0.1, reach: 0.2 };
  for (const point of [[0.04, 0.12], [-0.02, 0.06]] as [number, number][]) {
    assert.deepEqual(snapToPlan(point, input), { point: [0, 0.1], guides: { point: [0, 0.1] } });
  }
  assert.deepEqual(snapToPlan([-0.08, 0], input).point, [0, 0]);
});

test("the ruler snaps to the rendered mitre where free walls meet at an L", () => {
  const walls = [
    wall("horizontal", [0, 0], [4, 0]),
    wall("vertical", [4, 0], [4, 3]),
  ];
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallEdges = outlineEdges(rendered);
  assert.deepEqual(snapToPlan([4.11, -0.08], { rooms: [], walls, wallEdges, grid: 0.1, reach: 0.2 }).point, [4.1, -0.1]);
  assert.deepEqual(snapToPlan([3.9, 0.1], { rooms: [], walls, wallEdges, grid: 0.1, reach: 0.2 }).point, [3.9, 0.1]);
});

test("the ruler does not snap to the hidden mitre seam inside an L-shaped wall join", () => {
  const walls = [wall("horizontal", [0, 0], [4, 0]), wall("vertical", [4, 0], [4, 3])];
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallEdges = outlineEdges(rendered);
  assert.deepEqual(snapToPlan([4.05, -0.05], { rooms: [], walls, wallEdges, grid: 0.01, reach: 0.04 }), {
    point: [4.05, -0.05], guides: {},
  });
});

test("free wall endpoints still provide ruler axis alignment away from the wall", () => {
  const free = wall("free", [1.03, 1], [1.03, 2]);
  assert.deepEqual(snapToPlan([1.04, 8], {
    rooms: [],
    walls: [free],
    wallEdges: [{ wallId: free.id, a: [10, 10], b: [11, 10] }],
    grid: 0.1,
    reach: 0.1,
  }), { point: [1.03, 8], guides: { x: 1.03 } });
});

test("an exact room corner wins over a nearby free-wall contour crossing", () => {
  const walls = [wall("near", [0.2, -1], [0.2, 1])];
  const rendered = generateWalls([box("room", 0, 0, 4, 3)], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallEdges = outlineEdges(rendered);
  assert.deepEqual(snapToPlan([0, 0], {
    rooms: [box("room", 0, 0, 4, 3)], walls, wallEdges, grid: 0.1, reach: 0.2,
  }).point, [0, 0]);
});

test("a free-wall face does not steal an exact room-wall hit because of grid rounding", () => {
  const walls = [wall("near", [1, 0.12], [3, 0.12])];
  const room = box("room", 0, 0, 4, 3);
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallEdges = outlineEdges(rendered);
  assert.deepEqual(snapToPlan([2.049, 0], {
    rooms: [room], walls, wallEdges, grid: 0.1, reach: 0.2,
  }).point, [2, 0]);
});

test("an exact room-wall hit wins over a nearby free-wall crossing", () => {
  const room = box("room", 0, 0, 4, 3);
  const walls = [wall("near", [2, -2], [2, 2])];
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallEdges = outlineEdges(rendered);
  assert.deepEqual(snapToPlan([2.25, 0], {
    rooms: [room], walls, wallEdges, grid: 0.05, reach: 0.2,
  }).point, [2.25, 0]);
});

test("a room edge wins over a parallel free-wall face even near a room corner", () => {
  const room = box("room", 0, 0, 4, 3);
  const walls = [wall("near", [0, 0.12], [3, 0.12])];
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallEdges = outlineEdges(rendered);
  assert.deepEqual(snapToPlan([0.12, 0], {
    rooms: [room], walls, wallEdges, grid: 0.1, reach: 0.2,
  }).point, [0.1, 0]);
});

test("an exact rendered crossing wins over a room edge's raster rounding", () => {
  const room = box("room", 0, 0, 4, 3);
  const walls = [wall("cross", [2.03, -2], [2.03, 2])];
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallEdges = outlineEdges(rendered);
  assert.deepEqual(snapToPlan([2.13, 0], {
    rooms: [room], walls, wallEdges, grid: 0.1, reach: 0.2,
  }).point, [2.13, 0]);
});

test("an exact free-wall face hit stays exact where a room wall is open", () => {
  const rooms = [{ ...box("room", 0, 0, 4, 3), wall_heights: [0, null, null, null] }];
  const walls = [wall("cross", [2.03, -1], [2.03, 1])];
  const rendered = generateWalls(rooms, { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallAreas = outlineAreas(rendered);
  const snapped = snapToPlan([2.13, 0], {
    rooms,
    walls,
    wallEdges: outlineEdges(rendered),
    wallAreas,
    visibleWallEndpoints: [walls[0].a, walls[0].b],
    extend: true,
    grid: 0.1,
    reach: 0.2,
  });
  assert.deepEqual(snapped, { point: [2.13, 0], guides: { point: [2.13, 0] } });
});

test("an exact room corner wins over a rounded wall projection on a neighbouring edge", () => {
  const rooms = [box("corner", 2.13, 0, 3, 1), box("neighbour", 0, 0, 4, -2)];
  const walls = [wall("near", [2.03, -1], [2.03, 1])];
  const rendered = generateWalls(rooms, { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallAreas = outlineAreas(rendered);
  assert.deepEqual(snapToPlan([2.13, 0], {
    rooms, walls, wallEdges: outlineEdges(rendered), wallAreas,
    visibleWallEndpoints: [walls[0].a, walls[0].b], grid: 0.1, reach: 0.2,
  }).point, [2.13, 0]);
});

test("the ruler does not snap to free-wall faces across a doorway", () => {
  const rail = wall("rail", [0, 0], [4, 0]);
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, [rail]).walls;
  const areas = outlineAreas(rendered);
  const geometry = freeWallOpeningGeometry([], [rail], rendered, [{ id: "door", room_id: "room", edge: 0, offset: 2, width: 1, type: "door", sill: 0, height: 2, hinge: "left", leaves: 1, swing: "in", wall: rail.id, contact: null, contact2: null, cover: null, tilt: null }]);
  const edges = excludeOpeningEdges(outlineEdges(rendered), [rail], geometry);
  const gap = snapToPlan([2.037, 0.1], {
    rooms: [], walls: [rail], wallEdges: edges, wallAreas: areas, visibleWallEndpoints: [rail.a, rail.b], grid: 0.1, reach: 0.08,
  });
  assert.deepEqual(gap, { point: [2, 0.1], guides: {} });
  const solid = snapToPlan([1.037, 0.1], {
    rooms: [], walls: [rail], wallEdges: edges, wallAreas: areas, visibleWallEndpoints: [rail.a, rail.b], grid: 0.1, reach: 0.08,
  });
  assert.deepEqual(solid, { point: [1.037, 0.1], guides: { point: [1.037, 0.1] } });
});

test("a room-wall opening also removes the matching face on a parallel free wall", () => {
  const room = box("room", 0, 0, 4, 3);
  const rail = { ...wall("rail", [0, -0.3], [4, -0.3]), thickness: 0.2 };
  const walls = [rail];
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const areas = outlineAreas(rendered);
  const opening = { id: "door", room_id: room.id, edge: 0, offset: 2, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, contact: null, contact2: null, cover: null, tilt: null };
  const geometry = freeWallOpeningGeometry([room], walls, rendered, [opening]);
  const edges = excludeOpeningEdges(outlineEdges(rendered), walls, geometry);
  const gap = snapToPlan([2.037, -0.4], { rooms: [], walls, wallEdges: edges, wallAreas: areas, visibleWallEndpoints: [rail.a, rail.b], grid: 0.1, reach: 0.08 });
  assert.deepEqual(gap, { point: [2, -0.4], guides: {} });
  const solid = snapToPlan([1.037, -0.4], { rooms: [], walls, wallEdges: edges, wallAreas: areas, visibleWallEndpoints: [rail.a, rail.b], grid: 0.1, reach: 0.08 });
  assert.deepEqual(solid, { point: [1.037, -0.4], guides: { point: [1.037, -0.4] } });
});

test("the ruler clips an endcap inside a doorway but preserves its exact visible corners", () => {
  const rail = wall("rail", [0, 0], [4, 0]);
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, [rail]).walls;
  const door = { id: "door", room_id: "room", edge: 0, offset: 2, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, wall: rail.id, contact: null, contact2: null, cover: null, tilt: null };
  const geometry = freeWallOpeningGeometry([], [rail], rendered, [door]);
  const endcap = { wallId: rail.id, a: [2, -0.1] as [number, number], b: [2, 0.1] as [number, number] };
  assert.equal(excludeOpeningEdges([endcap], [rail], geometry).some((edge) => edge.a[0] === 2 && edge.b[0] === 2), false);
  assert.equal(insideFreeWallOpening([2, 0], rail, geometry), true);
  assert.equal(insideFreeWallOpening([1.5, 0], rail, geometry), false);
  const visibleEdges = excludeOpeningEdges(outlineEdges(rendered), [rail], geometry);
  for (const x of [1.5, 2.5]) assert.deepEqual(snapToPlan([x, -0.1], {
    rooms: [], walls: [rail], wallEdges: visibleEdges, wallAreas: outlineAreas(rendered), grid: 0.1, reach: 0.08,
  }), { point: [x, -0.1], guides: { point: [x, -0.1] } });
  assert.deepEqual(snapToPlan([2, -0.08], {
    rooms: [], walls: [rail], wallEdges: excludeOpeningEdges([endcap], [rail], geometry), wallAreas: outlineAreas(rendered),
    visibleWallEndpoints: [rail.a, rail.b], grid: 0.1, reach: 0.08,
  }), { point: [2, -0.1], guides: {} });
});

test("overlapping openings keep only the outside jambs of their combined gap", () => {
  const rail = wall("rail", [0, 0], [4, 0]);
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, [rail]).walls;
  const opening = (id: string, offset: number) => ({ id, room_id: "room", edge: 0, offset, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, wall: rail.id, contact: null, contact2: null, cover: null, tilt: null });
  const geometry = freeWallOpeningGeometry([], [rail], rendered, [opening("first", 2), opening("second", 2.5)]);
  const edges = excludeOpeningEdges(outlineEdges(rendered), [rail], geometry);
  assert.deepEqual(geometry.jambEdges.map((edge) => edge.a[0]), [1.5, 3]);
  assert.equal(edges.some((edge) => Math.abs(edge.a[0] - 2) < 1e-7 && Math.abs(edge.b[0] - 2) < 1e-7), false, "touching masks have no interior shared edge");
  assert.deepEqual(snapToPlan([2.013, 0.02], { rooms: [], walls: [rail], wallEdges: edges, wallAreas: outlineAreas(rendered), wallGapPolygons: geometry.gapPolygons, grid: 0.1, reach: 0.05 }), {
    point: [2, 0], guides: {},
  });
});

test("a parallel wall contour outside an opening mask stays snapable", () => {
  const host = { ...wall("host", [0, 0], [10, 0]), thickness: 0.2 };
  const parallel = { ...wall("parallel", [0, 0.2], [10, 0.29]), thickness: 0.2 };
  const walls = [host, parallel];
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const areas = outlineAreas(rendered);
  const opening = { id: "door", room_id: "room", wall: host.id, edge: 0, offset: 8, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, contact: null, contact2: null, cover: null, tilt: null };
  const geometry = freeWallOpeningGeometry([], walls, rendered, [opening]);
  const freeIds = new Set(areas.filter((area) => area.free).map((area) => area.wallId));
  const options = {
    rooms: [], walls, wallEdges: excludeOpeningEdges(outlineEdges(rendered), walls, geometry),
    wallAreaEdges: excludeOpeningEdges(visibleFreeWallEdges(areas, areas), walls, geometry).filter((edge) => !freeIds.has(edge.wallId)),
    wallAreas: areas, wallGapPolygons: geometry.gapPolygons, grid: 0.1, reach: 0.04,
  };
  const snapped = snapToPlan([8, 0.372004], options);
  assert.deepEqual(snapped, { point: [8, 0.372], guides: { point: [8, 0.372] } });
});

test("overlapping opening masks split wall edges at the overlap", () => {
  const horizontal = { ...wall("horizontal", [0, 0], [4, 0]), thickness: 0.2 };
  const vertical = { ...wall("vertical", [2, -2], [2, 2]), thickness: 0.2 };
  const walls = [horizontal, vertical];
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const areas = outlineAreas(rendered);
  const opening = (host: string, offset: number) => ({ id: `${host}-${offset}`, room_id: "room", wall: host, edge: 0, offset, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, contact: null, contact2: null, cover: null, tilt: null });
  const check = (verticalOffset: number, cursor: [number, number]) => {
    const geometry = freeWallOpeningGeometry([], walls, rendered, [opening(horizontal.id, 1.56), opening(vertical.id, verticalOffset)]);
    const freeIds = new Set(areas.filter((area) => area.free).map((area) => area.wallId));
    const options = {
      rooms: [], walls, wallEdges: excludeOpeningEdges(outlineEdges(rendered), walls, geometry),
      wallAreaEdges: excludeOpeningEdges(visibleFreeWallEdges(areas, areas), walls, geometry).filter((edge) => !freeIds.has(edge.wallId)),
      wallAreas: areas, wallGapPolygons: geometry.gapPolygons, grid: 0.1, reach: 0.04,
    };
    return snapToPlan(cursor, options);
  };
  assert.equal(check(1.46, [2.061, -0.075]).guides.point, undefined, "a crossing inside the second opening is masked");
  assert.deepEqual(check(1.54, [2.061, 0.075]), { point: [2.06, 0.075], guides: { point: [2.06, 0.075] } });
});

test("a room opening jamb remains the snap target across touching wall footprints", () => {
  const room = box("room", 0, 0, 4, 3);
  const rail = { ...wall("rail", [0, -0.3], [4, -0.3]), thickness: 0.2 };
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, [rail]).walls;
  const areas = outlineAreas(rendered);
  const opening = { id: "door", room_id: room.id, edge: 0, offset: 2, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, contact: null, contact2: null, cover: null, tilt: null };
  const geometry = freeWallOpeningGeometry([room], [rail], rendered, [opening]);
  const wallEdges = excludeOpeningEdges(outlineEdges(rendered), [rail], geometry);
  const wallAreaEdges = areaOutlineEdges(rendered);
  assert.deepEqual(snapToPlan([1.52, -0.23], { rooms: [room], walls: [rail], wallEdges, wallJambEdges: geometry.jambEdges, wallAreas: areas, wallAreaEdges, wallGapPolygons: geometry.gapPolygons, grid: 0.1, reach: 0.05 }), {
    point: [1.5, -0.23], guides: { point: [1.5, -0.23] },
  });
});

test("a short free wall fully inside a room doorway does not create false jamb snaps", () => {
  const room = box("room", 0, 0, 4, 3);
  const rail = { ...wall("rail", [1.7, -0.3], [2.3, -0.3]), thickness: 0.2 };
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, [rail]).walls;
  const door = { id: "door", room_id: room.id, edge: 0, offset: 2, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, contact: null, contact2: null, cover: null, tilt: null };
  const geometry = freeWallOpeningGeometry([room], [rail], rendered, [door]);
  const edges = excludeOpeningEdges(outlineEdges(rendered), [rail], geometry);
  for (const x of [1.7, 2.3]) {
    const snapped = snapToPlan([x + 0.01, -0.32], { rooms: [], walls: [rail], wallEdges: edges, wallAreas: outlineAreas(rendered), grid: 0.1, reach: 0.08 });
    assert.equal(snapped.guides.point, undefined, `no false jamb snap at clipped wall end x=${x}`);
  }
});

test("a room opening keeps its visible jamb snap when a parallel free wall hides the room edge", () => {
  const room = box("room", 0, 0, 4, 3);
  const rail = { ...wall("rail", [0, -0.3], [4, -0.3]), thickness: 0.2 };
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, [rail]).walls;
  const door = { id: "door", room_id: room.id, edge: 0, offset: 2, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, contact: null, contact2: null, cover: null, tilt: null };
  const geometry = freeWallOpeningGeometry([room], [rail], rendered, [door]);
  const edges = excludeOpeningEdges(outlineEdges(rendered), [rail], geometry);
  const snapped = snapToPlan([1.52, -0.32], { rooms: [], walls: [rail], wallEdges: edges, wallAreas: outlineAreas(rendered), grid: 0.1, reach: 0.05 });
  assert.deepEqual(snapped, { point: [1.5, -0.32], guides: { point: [1.5, -0.32] } });
});

test("the rendered opening polygon hides crossing free-wall edges and endpoints", () => {
  const room = box("room", 0, 0, 4, 3);
  const front = { ...wall("front", [0, -0.3], [2, -0.3]), thickness: 0.2 };
  const crossing = { ...wall("crossing", [2.3, -2], [2.3, 2]), thickness: 0.2 };
  const walls = [front, crossing];
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const areas = outlineAreas(rendered);
  const opening = { id: "door", room_id: room.id, edge: 0, offset: 2, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, contact: null, contact2: null, cover: null, tilt: null };
  const geometry = freeWallOpeningGeometry([room], walls, rendered, [opening]);
  const wallEdges = excludeOpeningEdges(outlineEdges(rendered), walls, geometry);
  const freeIds = new Set(areas.filter((area) => area.free).map((area) => area.wallId));
  const wallAreaEdges = visibleFreeWallEdges(areas, areas).filter((edge) => !freeIds.has(edge.wallId));
  const snapped = snapToPlan([2.403, -0.32], { rooms: [room], walls, wallEdges, wallAreaEdges, wallGapPolygons: geometry.gapPolygons, wallAreas: areas, grid: 0.1, reach: 0.08 });
  assert.deepEqual(snapped.point, [2.4, -0.3]);
  assert.equal(snapped.guides.point, undefined, "the opening-hidden crossing wall contributes no point snap");

  const short = { ...wall("short", [1.73, -0.3], [3.77, -0.3]), thickness: 0.2 };
  const shortWalls = [short];
  const shortRendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, shortWalls).walls;
  const shortGeometry = freeWallOpeningGeometry([room], shortWalls, shortRendered, [opening]);
  assert.equal(insideFreeWallOpening(short.a, short, shortGeometry), true);
});

test("the visible cut across a free wall at an opening edge is a ruler target", () => {
  const room = box("room", 0, 0, 4, 3);
  const crossing = { ...wall("crossing", [2, -2], [2, 2]), thickness: 0.2 };
  const walls = [crossing];
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const areas = outlineAreas(rendered);
  const opening = { id: "door", room_id: room.id, edge: 0, offset: 2, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, contact: null, contact2: null, cover: null, tilt: null };
  const geometry = freeWallOpeningGeometry([room], walls, rendered, [opening]);
  const wallEdges = excludeOpeningEdges(outlineEdges(rendered), walls, geometry);
  const freeIds = new Set(areas.filter((area) => area.free).map((area) => area.wallId));
  const wallAreaEdges = excludeOpeningEdges(visibleFreeWallEdges(areas, areas), walls, geometry).filter((edge) => !freeIds.has(edge.wallId));
  assert.deepEqual(snapToPlan([2.013, -0.218], { rooms: [room], walls, wallEdges, wallAreas: areas, wallAreaEdges, wallGapPolygons: geometry.gapPolygons, grid: 0.1, reach: 0.04 }), {
    point: [2.013, -0.21], guides: { point: [2.013, -0.21] },
  });
});

test("an opening boundary at a free-wall endpoint does not invent a jamb", () => {
  const room = box("room", 0, 0, 4, 3);
  const short = { ...wall("short", [1.5, -0.3], [2.3, -0.3]), thickness: 0.2 };
  const walls = [short];
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const opening = { id: "door", room_id: room.id, edge: 0, offset: 2, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, contact: null, contact2: null, cover: null, tilt: null };
  const geometry = freeWallOpeningGeometry([room], walls, rendered, [opening]);
  assert.equal(geometry.jambEdges.some((edge) => edge.wallId === short.id && Math.abs(edge.a[0] - 1.5) < 1e-7 && Math.abs(edge.b[0] - 1.5) < 1e-7), false);
  const edges = excludeOpeningEdges(outlineEdges(rendered), walls, geometry);
  const snapped = snapToPlan([1.514, -0.32], { rooms: [room], walls, wallEdges: edges, wallAreas: outlineAreas(rendered), wallGapPolygons: geometry.gapPolygons, grid: 0.1, reach: 0.04 });
  assert.equal(snapped.guides.point, undefined, "a fully masked endpoint must not snap through the opening");
});

test("mask boundaries inside a wall remain targets when a polygon corner touches its contour", () => {
  const room = box("room", 0, 0, 4, 3);
  const crossing = { ...wall("crossing", [2.5, -2], [2.5, 2]), thickness: 0.2 };
  const walls = [crossing];
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const areas = outlineAreas(rendered);
  const opening = { id: "door", room_id: room.id, edge: 0, offset: 2, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, contact: null, contact2: null, cover: null, tilt: null };
  const geometry = freeWallOpeningGeometry([room], walls, rendered, [opening]);
  const edges = excludeOpeningEdges(outlineEdges(rendered), walls, geometry);
  const snapped = snapToPlan([2.45, -0.218], { rooms: [room], walls, wallEdges: edges, wallAreas: areas, wallGapPolygons: geometry.gapPolygons, grid: 0.1, reach: 0.04 });
  assert.deepEqual(snapped, { point: [2.45, -0.21], guides: { point: [2.45, -0.21] } });
});

test("room opening masks are stable when a distant free wall is added", () => {
  const room = { ...box("room", 0, 0, 4, 3), points: [[0, 0], [4, 4], [0, 6], [-4, 2]] as [number, number][] };
  const opening = { id: "door", room_id: room.id, edge: 0, offset: 2, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, contact: null, contact2: null, cover: null, tilt: null };
  const wallsFor = (freeWalls: ReturnType<typeof wall>[]) => {
    const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, freeWalls).walls;
    const areas = outlineAreas(rendered);
    const geometry = freeWallOpeningGeometry([room], freeWalls, rendered, [opening]);
    const freeIds = new Set(areas.filter((area) => area.free).map((area) => area.wallId));
    return {
      rooms: [room], walls: freeWalls,
      wallEdges: excludeOpeningEdges(outlineEdges(rendered), freeWalls, geometry),
      wallAreaEdges: excludeOpeningEdges(visibleFreeWallEdges(areas, areas), freeWalls, geometry).filter((edge) => !freeIds.has(edge.wallId)),
      wallAreas: areas, wallGapPolygons: geometry.gapPolygons, grid: 0.1, reach: 0.04,
    };
  };
  const cursor: [number, number] = [1.44, 1.41];
  const withoutWall = snapToPlan(cursor, wallsFor([]));
  const withDistantWall = snapToPlan(cursor, wallsFor([wall("remote", [10, 10], [12, 10])]));
  assert.deepEqual(withDistantWall, withoutWall);
});

test("a plan-view opening still masks walls when its room wall has zero height", () => {
  const room = { ...box("room", 0, 0, 4, 3), wall_heights: [0, null, null, null] };
  const crossing = { ...wall("crossing", [2, -2], [2, 2]), thickness: 0.2 };
  const walls = [crossing];
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const areas = outlineAreas(rendered);
  const opening = { id: "door", room_id: room.id, edge: 0, offset: 2, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, contact: null, contact2: null, cover: null, tilt: null };
  const geometry = freeWallOpeningGeometry([room], walls, rendered, [opening]);
  assert.equal(geometry.gapPolygons.length, 1, "the opening layer draws its fallback gap without a host wall");
  const wallEdges = excludeOpeningEdges(outlineEdges(rendered), walls, geometry);
  const freeIds = new Set(areas.filter((area) => area.free).map((area) => area.wallId));
  const wallAreaEdges = excludeOpeningEdges(visibleFreeWallEdges(areas, areas), walls, geometry).filter((edge) => !freeIds.has(edge.wallId));
  const snapped = snapToPlan([2.103, 0.023], { rooms: [room], walls, wallEdges, wallAreas: areas, wallAreaEdges, wallGapPolygons: geometry.gapPolygons, grid: 0.1, reach: 0.04 });
  assert.equal(snapped.guides.point, undefined);
});

test("the ruler snaps to the visible side of a doorway across wall thickness", () => {
  const rail = wall("rail", [0, 0], [4, 0]);
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, [rail]).walls;
  const door = { id: "door", room_id: "room", edge: 0, offset: 2.03, width: 1, type: "door" as const, sill: 0, height: 2, hinge: "left" as const, leaves: 1 as const, swing: "in" as const, wall: rail.id, contact: null, contact2: null, cover: null, tilt: null };
  const geometry = freeWallOpeningGeometry([], [rail], rendered, [door]);
  const wallEdges = excludeOpeningEdges(outlineEdges(rendered), [rail], geometry);
  assert.deepEqual(snapToPlan([1.53, 0], {
    rooms: [], walls: [rail], wallEdges, wallAreas: outlineAreas(rendered), grid: 0.1, reach: 0.05,
  }), { point: [1.53, 0], guides: { point: [1.53, 0] } });
});

test("an exact hit on a separate free wall beats a nearby wall crossing", () => {
  const walls = [
    wall("horizontal", [0, 0], [4, 0]),
    wall("vertical", [2, -2], [2, 2]),
    wall("third", [2.15, 0.25], [4, 0.25]),
  ];
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallEdges = outlineEdges(rendered);
  assert.deepEqual(snapToPlan([2.18, 0.15], {
    rooms: [], walls, wallEdges, grid: 0.1, reach: 0.2,
  }).point, [2.18, 0.15]);
  assert.deepEqual(snapToPlan([2.18, 0.151], {
    rooms: [], walls, wallEdges, grid: 0.1, reach: 0.2,
  }).point, [2.18, 0.15]);
});

test("the ruler ignores wall-face segments hidden inside a crossing wall", () => {
  const walls = [wall("horizontal", [0, 0], [4, 0]), wall("vertical", [2, -2], [2, 2])];
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallEdges = outlineEdges(rendered);
  const snapped = snapToPlan([2.02, 0.101], { rooms: [], walls, wallEdges, wallAreas: outlineAreas(rendered), grid: 0.01, reach: 0.04 });
  assert.deepEqual(snapped, { point: [2.02, 0.1], guides: {} });
});

test("the ruler does not snap to endpoints of a fully hidden free wall", () => {
  const hidden = wall("hidden", [1.03, 0.13], [3.03, 0.13]);
  const snapped = snapToPlan([1.036, 0.14], {
    rooms: [],
    walls: [hidden],
    wallEdges: [],
    wallAreas: [
      { wallId: hidden.id, footprint: [[1, 0.08], [3.1, 0.08], [3.1, 0.18], [1, 0.18]], free: true },
      { wallId: "room-wall", footprint: [[0, 0], [4, 0], [4, 0.25], [0, 0.25]] },
    ],
    grid: 0.1,
    reach: 0.2,
  });
  assert.deepEqual(snapped, { point: [1, 0.1], guides: {} });
});

test("the ruler does not align to a partly hidden free-wall endpoint", () => {
  const walls = [
    { ...wall("wide", [0, 0], [2, 0]), thickness: 0.4 },
    { ...wall("partial", [1.03, 0.03], [4, 0.03]), thickness: 0.1 },
  ];
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const snapped = snapToPlan([1.036, 5], {
    rooms: [], walls, wallEdges: outlineEdges(rendered), wallAreas: outlineAreas(rendered), grid: 0.1, reach: 0.1,
  });
  assert.deepEqual(snapped, { point: [1, 5], guides: {} });
});

test("generated free-wall crossing corners snap from all four approaches", () => {
  const walls = [wall("horizontal", [0, 0], [4, 0]), wall("vertical", [2, -2], [2, 2])];
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallEdges = outlineEdges(rendered);
  const wallAreaEdges = areaOutlineEdges(rendered);
  const cases: [number, number, [number, number]][] = [
    [2.12, 0.13, [2.1, 0.1]],
    [2.13, 0.12, [2.1, 0.1]],
    [1.88, 0.13, [1.9, 0.1]],
    [2.12, -0.13, [2.1, -0.1]],
    [1.88, -0.13, [1.9, -0.1]],
  ];
  for (const [x, z, expected] of cases) assert.deepEqual(snapToPlan([x, z], {
    rooms: [], walls, wallEdges, wallAreas: outlineAreas(rendered), wallAreaEdges, grid: 0.1, reach: 0.08,
  }).point, expected);
});

test("overlapping free walls retain their shared visible outside edge", () => {
  const walls = [wall("left", [0, 0], [4, 0]), wall("right", [2, 0], [6, 0])];
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallEdges = outlineEdges(rendered);
  const snapped = snapToPlan([3.04, 0.12], {
    rooms: [], walls, wallEdges, wallAreas: outlineAreas(rendered), grid: 0.1, reach: 0.2,
  });
  assert.deepEqual(snapped, { point: [3.04, 0.1], guides: { point: [3.04, 0.1] } });
  const opposite = snapToPlan([3.04, -0.12], {
    rooms: [], walls, wallEdges, wallAreas: outlineAreas(rendered), grid: 0.1, reach: 0.2,
  });
  assert.deepEqual(opposite, { point: [3.04, -0.1], guides: { point: [3.04, -0.1] } });
});

test("room-wall crossings remain reachable when the cursor approaches along the free wall face", () => {
  const room = box("room", 0, 0, 4, 3);
  const walls = [wall("cross", [2, -2], [2, 2])];
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const wallEdges = outlineEdges(rendered);
  const snapped = snapToPlan([2.12, 0.03], {
    rooms: [room], walls, wallEdges, wallAreas: outlineAreas(rendered), grid: 0.1, reach: 0.2,
  });
  assert.deepEqual(snapped.point, [2.1, 0]);
});

test("a T-junction with a room wall does not expose a mitre seam inside the wall mass", () => {
  const room = box("room", 0, 0, 4, 3);
  const walls = [wall("tee", [2, 0], [2, -2])];
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const snapped = snapToPlan([2.05, -0.1], {
    rooms: [room], walls, wallEdges: outlineEdges(rendered), wallAreas: outlineAreas(rendered), grid: 0.01, reach: 0.04,
  });
  assert.notDeepEqual(snapped.guides, { point: [2.05, -0.1] });
});

test("free walls snap to the outside edge of a room wall", () => {
  const room = box("room", 0, 0, 4, 3);
  const walls = [wall("cross", [2, -2], [2, 2])];
  const rendered = generateWalls([room], { interior: 0.2, exterior: 0.2 }, walls).walls;
  const snapped = snapToPlan([2.12, -0.23], {
    rooms: [room], walls, wallEdges: outlineEdges(rendered), wallAreas: outlineAreas(rendered), grid: 0.1, reach: 0.08,
  });
  assert.deepEqual(snapped.point, [2.1, -0.2]);
});

test("crossings on a T-junction do not pull a point to the other side of the wall", () => {
  const walls = [wall("through", [0, 0], [4, 0]), wall("tee", [2, 0], [2, 2])];
  const rendered = generateWalls([], { interior: 0.1, exterior: 0.2 }, walls).walls;
  const snapped = snapToPlan([2.06, -0.05], {
    rooms: [], walls, wallEdges: outlineEdges(rendered), wallAreas: outlineAreas(rendered), grid: 0.1, reach: 0.15,
  });
  assert.deepEqual(snapped.point, [2.06, -0.05]);
});

test("a free wall coincident with a room edge stays snapable regardless of its ID", () => {
  const room = box("room", 0, 0, 4, 3);
  for (const id of ["a", "z"]) {
    const walls = [wall(id, [1, -0.15], [3, -0.15])];
    const rendered = generateWalls([room], { interior: 0.1, exterior: 0.2 }, walls).walls;
    const snapped = snapToPlan([2.036, -0.205], {
      rooms: [room], walls, wallEdges: outlineEdges(rendered), wallAreas: outlineAreas(rendered), grid: 0.1, reach: 0.04,
    });
    assert.deepEqual(snapped, { point: [2.036, -0.2], guides: { point: [2.036, -0.2] } });
  }
});

test("wall endpoints still align across the plan when the cursor is outside the wall body", () => {
  const free = wall("horizontal", [1.03, 1], [4, 1]);
  const rendered = generateWalls([], { interior: 0.2, exterior: 0.2 }, [free]).walls;
  assert.deepEqual(snapToPlan([1.04, 8], {
    rooms: [], walls: [free], wallEdges: outlineEdges(rendered), wallAreas: outlineAreas(rendered), grid: 0.1, reach: 0.1,
  }), { point: [1.03, 8], guides: { x: 1.03 } });
});

test("dragging one end of a wall still lines up with its own fixed end (#252)", () => {
  const dragged = wall("w", [0, 0], [3, 0]);
  const snapped = snapToPlan([3, 0.04], { rooms: [], walls: [dragged], skipWall: { id: "w", end: "b" }, grid: 0.1, reach: 0.2 });
  assert.deepEqual(snapped.guides, { z: 0 });
});

test("a wall drawn by its face is snapped to along the line the user sees, not its middle (#252)", () => {
  const face = { id: "f", a: [1.12, 0] as [number, number], b: [1.12, 3] as [number, number], thickness: 0.24, axis: "left" as const };
  const [a, b] = wallAxisLine(face, 0.12);
  assert.deepEqual(snapToPlan([1, 3.03], { rooms: [], walls: [{ id: "f", a, b }], grid: 0.1, reach: 0.2 }).point, [1, 3]);
});
