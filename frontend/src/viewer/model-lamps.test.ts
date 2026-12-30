import assert from "node:assert/strict";
import test from "node:test";
import { BoxGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from "three";
import { blendStrip, lightModel, shadeLevel, tappedLamp, type ModelLamp } from "./model-lamps.ts";

const lamp = (entity: string, x: number, shine: ModelLamp["shine"], z = 0): ModelLamp => ({ entity, at: [x, 2, z], shine });
const red = { color: [1, 0, 0] as [number, number, number], level: 1 };
const blue = { color: [0, 0, 1] as [number, number, number], level: 0.5 };

function model(): { group: Group; left: Mesh; right: Mesh; frame: Mesh } {
  const group = new Group();
  const part = (name: string, x: number, w: number) => {
    const mesh = new Mesh(new BoxGeometry(w, 0.2, 0.2), Object.assign(new MeshStandardMaterial({ color: 0xffffff }), { name }));
    mesh.position.set(x, 2, 0);
    group.add(mesh);
    return mesh;
  };
  return { group, left: part("Lamp left", -0.4, 0.3), right: part("Lamp right", 0.4, 0.3), frame: part("Brass", 0, 1.2) };
}
const glow = (m: Mesh) => (m.material as MeshStandardMaterial).emissive;

test("each glass shines like the lamp in it, the frame does not", () => {
  const { group, left, right, frame } = model();
  assert.equal(lightModel(group, [lamp("light.a", -0.4, red), lamp("light.b", 0.4, blue)], null), true);
  assert.ok(glow(left).r > 0.9 && glow(left).b === 0);
  assert.ok(glow(right).b > 0 && glow(right).b < glow(left).r && glow(right).r === 0, "a dimmed bulb is darker");
  assert.equal(glow(frame).getHex(), 0);
  lightModel(group, [lamp("light.a", -0.4, null), lamp("light.b", 0.4, blue)], null);
  assert.equal(glow(left).getHex(), 0);
  assert.ok((right.material as MeshStandardMaterial).userData.nfEmissive.equals(glow(right)), "tinting other parts does not put it out");
});

test("without a lamp in it, a glass follows the light its model is linked to", () => {
  const { group, left } = model();
  lightModel(group, [lamp("light.far", 5, blue)], lamp("light.own", 0, red));
  assert.ok(glow(left).r > 0.9);
});

test("one glass with two lamps shows both colours, and a tap means the nearer lamp", () => {
  const group = new Group();
  const glass = new Mesh(new BoxGeometry(1, 0.2, 0.2), Object.assign(new MeshStandardMaterial(), { name: "Lamp" }));
  const shared = glass.geometry;
  glass.position.y = 2;
  group.add(glass);
  lightModel(group, [lamp("light.a", -0.3, red), lamp("light.b", 0.3, blue)], null);
  assert.ok((glass.material as MeshStandardMaterial).emissiveMap);
  assert.notEqual(glass.geometry, shared, "the shared model stays as it is");
  assert.equal(shared.getAttribute("uv1"), undefined);
  assert.equal(tappedLamp(glass, new Vector3(-0.4, 2, 0)), "light.a");
  assert.equal(tappedLamp(glass, new Vector3(0.4, 2, 0)), "light.b");
  const strip = blendStrip(red, blue);
  assert.ok(strip[0] > 200 && strip[2] < 60 && strip[strip.length - 2] > 100 && strip[strip.length - 4] < 60);
});

test("a model without lamp parts is left alone; brightness covers the whole range", () => {
  assert.equal(lightModel(new Group(), [], null), false);
  assert.ok(shadeLevel(0.2) < 0.3);
  assert.equal(shadeLevel(1), 1);
  assert.equal(shadeLevel(1.5), 1);
});
