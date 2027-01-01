import assert from "node:assert/strict";
import test from "node:test";
import { BoxGeometry, Group, Mesh, MeshBasicMaterial } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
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

test("a display of two materials, which the loader makes a group of, is found whole", async () => {
  // two triangles side by side: x from 0 to 1 and from 1 to 2, both 0.5 high
  const corners = new Float32Array([0, 0, 0, 1, 0, 0, 0, 0.5, 0, 1, 0, 0.1, 2, 0, 0.1, 2, 0.5, 0.1]);
  const gltf = {
    asset: { version: "2.0" },
    scene: 0,
    scenes: [{ nodes: [0, 1] }],
    nodes: [{ name: "Case", mesh: 1 }, { name: "Screen", mesh: 0, translation: [0, 1, 0] }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0 }, material: 0 }, { attributes: { POSITION: 1 }, material: 1 }] }, { primitives: [{ attributes: { POSITION: 0 } }] }],
    materials: [{ name: "Glass" }, { name: "Rim" }],
    accessors: [0, 36].map((byteOffset, i) => ({ bufferView: 0, byteOffset, componentType: 5126, count: 3, type: "VEC3", min: [i, 0, i / 10], max: [i + 1, 0.5, i / 10] })),
    bufferViews: [{ buffer: 0, byteLength: 72 }],
    buffers: [{ byteLength: 72 }],
  };
  // as a binary file: the description, padded to four bytes, and the corners
  const json = Buffer.from(JSON.stringify(gltf));
  const text = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, " ")]);
  const head = (...numbers: number[]) => Buffer.from(Uint32Array.from(numbers).buffer);
  const file = Buffer.concat([head(0x46546c67, 2, 28 + text.length + 72, text.length, 0x4e4f534a), text, head(72, 0x004e4942), Buffer.from(corners.buffer)]);
  const { scene } = await new GLTFLoader().parseAsync(new Uint8Array(file).buffer, "");
  const part = scene.getObjectByName("Screen")!;
  assert.equal((part as Mesh).isMesh, undefined, "a group");
  assert.equal(part.children.length, 2);
  const r = modelScreen(scene)!;
  for (const [value, wanted] of [[r.x0, 0], [r.x1, 2], [r.y0, 1], [r.y1, 1.5], [r.z, 0.1]]) assert.ok(Math.abs(value - wanted) < 1e-6, JSON.stringify(r));
});
