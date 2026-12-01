import assert from "node:assert/strict";
import { test } from "node:test";
import { newFloor, type Floor, type Furniture, type Room } from "../../../model.ts";
import { snapToWall } from "../../../geometry/snap.ts";
import { snapDragged, squareHalves } from "./docking.ts";

const piece = (id: string, x: number, z: number, w: number, d: number, rotation = 0, extra: Partial<Furniture> = {}): Furniture =>
  ({ id, type: "sofa", x, z, rotation, w, d, h: 0.8, variant: null, entity: null, power: null, ...extra }) as Furniture;
const room = (id: string, points: [number, number][], extra: Partial<Room> = {}): Room => ({ id, name: id, area_id: null, points, floor_material: "wood", ...extra });
const hall = (furniture: Furniture[] = [], extra: Partial<Floor> = {}): Floor => ({
  ...newFloor("f", "F", 0),
  rooms: [room("r", [[0, 0], [5, 0], [5, 4], [0, 4]])],
  furniture,
  ...extra,
});
const WALLS = { wall_interior: 0.1, wall_exterior: 0.3 };
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} vs ${b}`);
/** The piece dragged to `raw` (where the pointer took its centre, not on any grid), grid 5 cm, with a reach of `reach` metres. */
const drag = (floor: Floor, p: Furniture, raw: [number, number], reach = 0.05) => snapDragged(floor, p, raw, 0.05, reach, WALLS);

test("a piece standing square to the plan has half its extent along x and z; one at an angle has none", () => {
  assert.deepEqual(squareHalves(piece("a", 0, 0, 2, 1, 0)), [1, 0.5]);
  assert.deepEqual(squareHalves(piece("a", 0, 0, 2, 1, 90)), [0.5, 1]);
  assert.deepEqual(squareHalves(piece("a", 0, 0, 2, 1, 270.2)), [0.5, 1]);
  assert.deepEqual(squareHalves(piece("a", 0, 0, 2, 1, -180)), [1, 0.5]);
  assert.equal(squareHalves(piece("a", 0, 0, 2, 1, 45)), null);
});

test("with nothing in reach, a dragged piece puts its left and front edges on the grid, not its centre", () => {
  const s = drag(hall(), piece("a", 1, 2, 0.41, 0.41), [1.333, 2.112]);
  near(Math.round((s.x - 0.205) / 0.05) * 0.05, s.x - 0.205);
  near(Math.round((s.z - 0.205) / 0.05) * 0.05, s.z - 0.205);
  assert.deepEqual(s.guides, {});
});

test("a piece at an angle keeps its centre on the grid", () => {
  const s = drag(hall(), piece("a", 1, 2, 0.41, 0.41, 30), [1.333, 2.112]);
  assert.deepEqual([s.x, s.z, s.rotation], [1.35, 2.1, 30]);
});

test("a piece docks flush against a neighbour beside it, with a guide on the shared edge", () => {
  const s = drag(hall([piece("b", 1.5, 2, 0.6, 0.6)]), piece("a", 3, 3, 0.4, 0.4), [2.03, 2.05]);
  near(s.x, 2.0);
  assert.equal(s.guides.x, 1.8);
});

test("a piece lines up with the front edge or the centre of a neighbour", () => {
  const other = piece("b", 1.0, 2.0, 0.6, 0.6); // z edges 1.7 and 2.3
  const edge = drag(hall([other]), piece("a", 3, 3, 0.4, 0.4), [3.0, 2.12]);
  near(edge.z, 2.1);
  assert.equal(edge.guides.z, 2.3);
  const centre = drag(hall([other]), piece("a", 3, 3, 0.5, 0.2), [3.0, 2.03]);
  near(centre.z, 2.0);
  assert.equal(centre.guides.z, 2.0);
});

test("only pieces up to 2 m away give lines to line up with", () => {
  const floor: Floor = { ...hall(), rooms: [room("r", [[0, 0], [10, 0], [10, 10], [0, 10]])] };
  floor.furniture = [piece("b", 1, 5, 0.6, 0.6)]; // front edge z = 5.3
  assert.equal(drag(floor, piece("a", 8, 8, 0.4, 0.4), [4.5, 5.12]).guides.z, undefined, "3 m between them");
  assert.equal(drag(floor, piece("a", 8, 8, 0.4, 0.4), [3.2, 5.12]).guides.z, 5.3, "1.7 m between them");
});

test("only pieces standing on the floor of the same room, outside the dragged piece's group, count", () => {
  const open = hall([piece("b", 5.5, 2, 0.6, 0.6)]);
  open.rooms = [room("r", [[0, 0], [5, 0], [5, 4], [0, 4]], { wall_heights: [null, 0, null, null] }), room("s", [[5, 0], [9, 0], [9, 4], [5, 4]])];
  assert.equal(drag(open, piece("a", 3, 2, 0.4, 0.4), [4.98, 2]).guides.x, undefined, "a piece in the next room, no wall between");
  const onTable = piece("c", 1.5, 2, 0.6, 0.6, 0, { mount_y: 0.75 } as Partial<Furniture>);
  assert.equal(drag(hall([onTable]), piece("a", 3, 2, 0.4, 0.4), [2.03, 2]).guides.x, undefined, "a piece standing on a table");
  const lamp = piece("l", 2.0, 2.0, 0.45, 0.45, 0, { type: "lamp_ceiling", h: 0.08 } as Partial<Furniture>);
  assert.deepEqual(drag(hall([lamp]), piece("a", 3, 3, 0.4, 0.4), [2.03, 2.03]).guides, {}, "a ceiling lamp");
  const mate = piece("b", 1.5, 2, 0.6, 0.6, 0, { group: "g" } as Partial<Furniture>);
  assert.equal(drag(hall([mate]), piece("a", 3, 3, 0.4, 0.4, 0, { group: "g" } as Partial<Furniture>), [2.03, 2.05]).guides.x, undefined, "same group");
});

test("a piece on the floor of a raised room counts as standing", () => {
  const raised = hall([piece("b", 1.5, 2, 0.6, 0.6)]);
  raised.rooms = [room("r", [[0, 0], [5, 0], [5, 4], [0, 4]], { floor_offset: 0.3 })];
  assert.equal(drag(raised, piece("a", 3, 3, 0.4, 0.4), [2.03, 2.05]).guides.x, 1.8);
});

test("against a wall every snap point is in reach: the wall, the centre and the front of a neighbour", () => {
  // a washer 0.70 deep with its back to the wall z = 0, a dryer 0.64 deep dragged beside it
  const floor = hall([piece("w", 1.0, 0.35, 0.6, 0.7)]);
  const at = (z: number) => drag(floor, piece("d", 3, 3, 0.6, 0.64), [1.6, z], 0.02);
  near(at(0.33).z, 0.32);
  near(at(0.352).z, 0.35);
  const front = at(0.375);
  near(front.z, 0.38);
  assert.equal(front.guides.z, 0.7);
  near(front.x, 1.6);
  assert.equal(front.rotation, 0);
});

test("a piece lines up its side with the end of a wall (an outer corner of the wall)", () => {
  const floor = hall([], { walls: [{ id: "w", a: [1, 2], b: [3.03, 2], thickness: 0.1 }] });
  const s = drag(floor, piece("k", 3, 3, 0.8, 0.5, 180), [2.61, 1.72]);
  assert.deepEqual([s.x, s.z, s.rotation], [2.63, 1.7, 180]);
  assert.equal(s.guides.x, 3.03);
});

test("in an inner corner a piece sits flush with its back on one wall and its side on the other", () => {
  const s = drag(hall(), piece("a", 3, 3, 0.8, 0.5), [0.43, 0.27]);
  assert.deepEqual([s.x, s.z, s.rotation], [0.4, 0.25, 0]);
});

test("dragged a little too far into a wall, a piece still sits flush in front of it", () => {
  const inner = hall([], { walls: [{ id: "w", a: [0.5, 2], b: [4.5, 2], thickness: 0.1 }] });
  near(drag(inner, piece("a", 2.5, 3, 1, 0.6), [2.5, 2.29]).z, 2.35);
  near(drag(hall(), piece("a", 2.5, 3, 1, 0.6), [2.5, 0.16]).z, 0.3);
  near(drag(hall(), piece("a", 3, 3, 0.8, 0.5), [0.25, 0.27], 0.2).x, 0.4);
});

test("a straight wall gives lines only where it ends seen from the room, not where walls meet it from behind", () => {
  // a corridor with three rooms behind its long wall, partitions at x = 3 and x = 6
  const floor = hall();
  floor.rooms = [
    room("hall", [[0, 0], [9, 0], [9, 1.2], [0, 1.2]]),
    room("a", [[0, 1.2], [3, 1.2], [3, 5], [0, 5]]),
    room("b", [[3, 1.2], [6, 1.2], [6, 5], [3, 5]]),
    room("c", [[6, 1.2], [9, 1.2], [9, 5], [6, 5]]),
  ];
  const lines = new Set<number>();
  for (let x = 0.5; x <= 8.5; x += 0.01) {
    const g = drag(floor, piece("p", 1, 0.9, 1, 0.4, 180), [x, 0.97]).guides.x;
    if (g !== undefined) lines.add(g);
  }
  assert.deepEqual([...lines].sort((a, b) => a - b), [0, 9]);
});

test("a wall half a millimetre off square still takes the side of a piece in the corner", () => {
  const floor = hall();
  floor.rooms = [room("r", [[0, 0], [5, 0], [5, 4], [0.0005, 4]])];
  near(drag(floor, piece("a", 3, 3, 0.8, 0.5), [0.43, 0.27]).x, 0.4);
});

test("against a slanting wall a piece keeps its centre on the grid, then sits flush", () => {
  const floor = hall();
  floor.rooms = [room("r", [[0, 0], [5, 0], [5, 4], [1, 4], [0, 3]])];
  const p = piece("a", 3, 2, 0.6, 0.4, 225);
  // the pointer 1.7 cm along the wall from a grid point: the piece takes the grid point, not the pointer
  const s = drag(floor, p, [1.012, 3.612]);
  const expected = snapToWall(floor, { ...p, x: 1.0, z: 3.6 }, WALLS)!;
  assert.deepEqual([s.x, s.z, s.rotation, s.guides], [expected.x, expected.z, expected.rotation, {}]);
});

test("a piece that does not stand on the floor (a ceiling lamp) keeps its centre on the grid and does not dock", () => {
  const lamp = piece("l", 4, 3, 0.45, 0.45, 0, { type: "lamp_ceiling", h: 0.08 } as Partial<Furniture>);
  assert.deepEqual(drag(hall([piece("b", 2, 2, 0.6, 0.6)]), lamp, [2.53, 2.02]), { x: 2.55, z: 2, rotation: 0, guides: {} });
});
