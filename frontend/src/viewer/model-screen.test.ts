import assert from "node:assert/strict";
import test from "node:test";
import { BoxGeometry, Group, Mesh, MeshBasicMaterial } from "three";
import { modelScreen } from "./meshes.ts";

test("the display of an own 3D model is found by its name, in the furniture's frame", () => {
  const floor = new Group();
  floor.position.set(3, 2.8, -1);
  const g = new Group();
  g.position.set(5, 1.4, 2);
  g.rotation.y = -Math.PI / 2;
  g.scale.setScalar(2);
  const screen = new Mesh(new BoxGeometry(0.1, 0.2, 0.02), new MeshBasicMaterial());
  screen.name = "Screen";
  screen.position.set(0, 0.1, 0.05);
  g.add(new Mesh(new BoxGeometry(1, 1, 0.01), new MeshBasicMaterial()), screen);
  floor.add(g);
  const r = modelScreen(g)!;
  const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, `${a} is not ${b}`);
  near(r.x0, -0.1);
  near(r.x1, 0.1);
  near(r.y0, 1.4);
  near(r.y1, 1.8);
  near(r.z, 0.12);
});

test("a material's name counts too, and a model without a display has none", () => {
  const g = new Group();
  const m = new Mesh(new BoxGeometry(1, 1, 1), new MeshBasicMaterial({ name: "Screen glass" }));
  g.add(m);
  assert.ok(modelScreen(g));
  m.material.name = "Oak";
  assert.equal(modelScreen(g), null);
});
