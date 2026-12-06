import assert from "node:assert/strict";
import { test } from "node:test";
import { pointInPolygon, type Vec2 } from "../model.ts";
import type { Floor, Furniture } from "../model.ts";
import { circlePath, robotObstacles, cleaningPath, ROBOT_SPEED, stepRobot, type RobotInfo, type RobotMotion } from "./robot.ts";

const hall: Vec2[] = [[0, 0], [6, 0], [6, 3], [0, 3]];
const info = (mode: RobotInfo["mode"], extra: Partial<RobotInfo> = {}): RobotInfo => ({ id: "r", floorId: "f", rest: [0, 0], restHeading: 0, mode, room: hall, ...extra });
const motion = (pos: Vec2, extra: Partial<RobotMotion> = {}): RobotMotion => ({ pos, heading: 0, path: [], next: 0, ...extra });

test("lanes run along the longer side, back and forth, and stay inside the room", () => {
  const path = cleaningPath(hall);
  assert.ok(path.length >= 16);
  assert.ok(path.every((p) => pointInPolygon(p, hall)));
  // along x: both ends of a lane share their z, and the next lane runs the other way
  for (let i = 0; i + 1 < path.length; i += 2) assert.equal(path[i][1], path[i + 1][1]);
  assert.ok(path[1][0] > path[0][0] && path[3][0] < path[2][0]);
  // a tall room is cleaned along z
  const tall: Vec2[] = [[0, 0], [3, 0], [3, 6], [0, 6]];
  const lane = cleaningPath(tall);
  assert.equal(lane[0][0], lane[1][0]);
});

test("a narrow room gives fewer lanes than a wide one, and a closet gives none", () => {
  assert.ok(cleaningPath([[0, 0], [6, 0], [6, 1], [0, 1]]).length < cleaningPath(hall).length);
  assert.deepEqual(cleaningPath([[0, 0], [0.3, 0], [0.3, 0.3], [0, 0.3]]), []);
});

test("lanes keep out of the missing corner of an L-shaped room", () => {
  const l: Vec2[] = [[0, 0], [4, 0], [4, 2], [2, 2], [2, 4], [0, 4]];
  assert.ok(cleaningPath(l).every((p) => pointInPolygon(p, l)));
});

test("lanes keep clear of furniture and never cross it when changing lanes", () => {
  const room: Vec2[] = [[0, 0], [5, 0], [5, 4], [0, 4]];
  const wardrobe: Vec2[] = [[0, 0], [2, 0], [2, 0.6], [0, 0.6]];
  const sofa: Vec2[] = [[2, 1.8], [4, 1.8], [4, 2.7], [2, 2.7]];
  const path = cleaningPath(room, 0.32, 0.22, [wardrobe, sofa]);
  assert.ok(path.length >= 4);
  for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]];
    for (let t = 0; t <= 1; t += 0.02) {
      const p: Vec2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      assert.ok(!pointInPolygon(p, wardrobe) && !pointInPolygon(p, sofa), `segment ${i} crosses furniture`);
    }
  }
});

test("the circle path surrounds its centre at the given radius", () => {
  const circle = circlePath([1, 2], 0.5, 8);
  assert.equal(circle.length, 8);
  for (const p of circle) assert.ok(Math.abs(Math.hypot(p[0] - 1, p[1] - 2) - 0.5) < 1e-9);
  assert.equal(circlePath([0, 0]).length, 12);
});

test("a returning robot turns on the spot first, then drives home and faces away from the dock", () => {
  const m = motion([2, 0]);
  const robot = info("returning");
  stepRobot(m, robot, 0.1);
  assert.deepEqual(m.pos, [2, 0], "facing +z while the dock lies at -x: only turning");
  let steps = 0;
  while (stepRobot(m, robot, 0.05) && steps++ < 600);
  assert.ok(Math.hypot(...m.pos) < 0.03);
  assert.ok(Math.abs(m.heading - robot.restHeading) < 0.05);
  assert.equal(stepRobot(m, robot, 0.05), false, "at rest it stays");
});

test("it never drives faster than its speed", () => {
  const m = motion([3, 0], { heading: -Math.PI / 2 });
  const before = m.pos[0];
  stepRobot(m, info("returning"), 1);
  assert.ok(before - m.pos[0] <= ROBOT_SPEED + 1e-9);
});

test("a cleaning robot follows its path round and round; idle, error and path-less robots stay put", () => {
  const path: Vec2[] = [[1, 1], [1, 2]];
  const m = motion([1, 1], { path, heading: 0 });
  const robot = info("cleaning");
  const seen = new Set<number>();
  for (let i = 0; i < 400; i++) {
    stepRobot(m, robot, 0.05);
    seen.add(m.next);
  }
  assert.deepEqual([...seen].sort(), [0, 1], "it keeps going between its two points");
  assert.equal(stepRobot(motion([1, 1]), robot, 0.05), false, "no path: nothing to do");
  assert.equal(stepRobot(motion([1, 1]), info("idle"), 0.05), false);
  assert.equal(stepRobot(motion([1, 1]), info("error"), 0.05), false);
});

test("floor openings are obstacles for the robot, whatever their height; a rug is not (#279)", () => {
  const piece = (id: string, type: string, x: number, z: number, w: number, d: number, h: number) => ({ id, type, x, z, w, d, h, rotation: 0 }) as Furniture;
  const floorOf = (id: string, elevation: number, furniture: Furniture[]) => ({ id, elevation, rooms: [], furniture }) as unknown as Floor;
  // a stairwell cut into the floor itself
  const upper = floorOf("og", 2.7, [piece("o", "stairwell", 3, 1.5, 1, 2.6, 0.02), piece("r", "rug", 1, 1, 1, 1, 0.02), piece("s", "sofa", 5, 1, 1, 1, 0.8)]);
  const found = robotObstacles([upper], upper, hall);
  assert.equal(found.length, 2);
  const path = cleaningPath(hall, 0.32, 0.22, found);
  assert.ok(path.length > 0);
  assert.ok(path.every((p) => !found.some((o) => pointInPolygon(p, o))), "no lane point over the opening or the sofa");
  // stairs on the floor below that reach up open the floor above just the same
  const ground = floorOf("eg", 0, [piece("t", "stairs", 3, 1.5, 1, 2.6, 2.7)]);
  const bare = floorOf("og", 2.7, []);
  assert.equal(robotObstacles([ground, bare], bare, hall).length, 1);
  // an armchair and a corner bench are not packs: they stay obstacles, whatever the name says
  const seats = floorOf("eg", 0, [piece("a", "armchair", 0.75, 2.2, 0.9, 0.9, 0.8), piece("b", "corner_bench", 5, 2.2, 1, 1, 0.5)]);
  assert.equal(robotObstacles([seats], seats, hall).length, 2);
  // ...but not stairs elsewhere
  const away = floorOf("eg", 0, [piece("t", "stairs", 30, 30, 1, 2.6, 2.7)]);
  assert.equal(robotObstacles([away, bare], bare, hall).length, 0);
});
