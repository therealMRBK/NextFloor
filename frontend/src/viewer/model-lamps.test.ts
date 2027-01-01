import assert from "node:assert/strict";
import test from "node:test";
import { BoxGeometry, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Vector3 } from "three";
import { blendStrip, disposeLampParts, drawn, flameLevel, lightModel, shadeLevel, tappedLamp, type ModelLamp } from "./model-lamps.ts";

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
  assert.equal((right.material as MeshStandardMaterial).userData.nfLamp, true, "tinting the model leaves it alone");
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
  const strip = blendStrip(red, { ...blue, level: 0.8 });
  assert.ok(strip[0] > 200 && strip[2] < 60 && strip[strip.length - 2] > 100 && strip[strip.length - 4] < 60);
});

test("a model without lamp parts is left alone; brightness covers the whole range", () => {
  assert.equal(lightModel(new Group(), [], null), false);
  const at = (percent: number) => shadeLevel(0.2 + 0.8 * Math.sqrt(percent / 100));
  for (const [percent, drawn] of [[1, 0.13], [10, 0.21], [50, 0.56], [100, 1]]) assert.ok(Math.abs(at(percent) - drawn) < 0.01, `${percent} %`);
  assert.ok(shadeLevel(0.12) > 0, "never as dark as a lamp that is off");
  assert.equal(shadeLevel(1), 1);
  assert.equal(shadeLevel(1.5), 1);
});

test("the shade of a flickering lamp stays bright enough to look lit", () => {
  const half = 0.2 + 0.8 * Math.sqrt(0.5);
  assert.ok(shadeLevel(flameLevel(half, half * 0.5)) > 0.55, "at the lowest point of the flicker");
  assert.ok(shadeLevel(flameLevel(half, half)) > shadeLevel(flameLevel(half, half * 0.5)) + 0.1, "the flicker stays visible");
  assert.ok(Math.abs(shadeLevel(flameLevel(1, 1)) - 1) < 1e-9);
  assert.ok(flameLevel(0.28, 0.14) < flameLevel(1, 0.5), "a dim flame is darker than a bright one");
});

test("a part that is only called a lamp keeps the look of its model until a light belongs to it", () => {
  const { group, left } = model();
  const mat = left.material as MeshStandardMaterial;
  mat.emissive.setRGB(0.2, 0.3, 0.4);
  const before = [mat.color.getHex(), mat.emissive.getHex(), mat.envMapIntensity];
  const look = () => [mat.color.getHex(), mat.emissive.getHex(), mat.envMapIntensity];
  assert.equal(lightModel(group, [lamp("light.far", 9, red)], null), false);
  assert.deepEqual(look(), before);
  assert.equal(lightModel(group, [lamp("light.a", -0.4, red)], null), true);
  assert.notDeepEqual(look(), before);
  assert.equal(tappedLamp(left, new Vector3(-0.4, 2, 0)), "light.a");
  assert.equal(lightModel(group, [], null), false);
  assert.deepEqual(look(), before);
  assert.equal(tappedLamp(left, new Vector3(-0.4, 2, 0)), null);
});

test("two shades one above the other each shine like the lamp at their own height", () => {
  const group = new Group();
  const shade = (y: number) => {
    const mesh = new Mesh(new BoxGeometry(0.3, 0.2, 0.3), Object.assign(new MeshStandardMaterial(), { name: "Lamp shade" }));
    mesh.position.set(0, y, 0);
    group.add(mesh);
    return mesh;
  };
  const [low, high] = [shade(1), shade(1.6)];
  const at = (entity: string, x: number, y: number, shine: ModelLamp["shine"]): ModelLamp => ({ entity, at: [x, y, 0], shine });
  lightModel(group, [at("light.low", -0.05, 1, red), at("light.high", 0.05, 1.6, blue)], null);
  assert.ok(glow(low).r > 0.9 && glow(low).b === 0);
  assert.ok(glow(high).b > 0 && glow(high).r === 0);
});

test("lamps that hang above two shades on one stand each light their own shade only", () => {
  const group = new Group();
  const shade = (x: number, y: number) => {
    const mesh = new Mesh(new BoxGeometry(0.36, 0.2, 0.36), Object.assign(new MeshStandardMaterial(), { name: "Lamp shade" }));
    mesh.position.set(x, y, 0);
    group.add(mesh);
    return mesh;
  };
  const [low, high] = [shade(0.19, 1), shade(0, 1.7)];
  const at = (entity: string, x: number, y: number, shine: ModelLamp["shine"]): ModelLamp => ({ entity, at: [x, y, 0], shine });
  const own = low.material.color.r;
  lightModel(group, [at("light.high", 0, 1.93, red), at("light.low", 0.19, 1.26, null)], null);
  assert.equal(low.material.color.r, own, "off, it keeps its own colour");
  assert.ok(glow(low).r === 0 && glow(high).r > 0.9);
});

/** One wide glass over two lamps, with a second set of texture coordinates of its own. */
function wideGlass(): { group: Group; glass: Mesh<BoxGeometry, MeshStandardMaterial>; made: BoxGeometry } {
  const group = new Group();
  const made = new BoxGeometry(1, 0.2, 0.2);
  made.setAttribute("uv1", new Float32BufferAttribute(new Float32Array(made.getAttribute("position").count * 2).fill(0.25), 2));
  const glass = new Mesh(made, Object.assign(new MeshStandardMaterial(), { name: "Lamp" }));
  glass.position.y = 2;
  group.add(glass);
  return { group, glass, made };
}

test("a model keeps its own texture coordinates while two lamps light it, and gets its geometry back after them", () => {
  const { group, glass, made } = wideGlass();
  const two = [lamp("light.a", -0.3, red), lamp("light.b", 0.3, blue)];
  lightModel(group, two, null);
  assert.ok([...glass.geometry.getAttribute("uv1").array].every((v) => v === 0.25));
  assert.equal(glass.material.emissiveMap!.channel, 2);
  assert.ok(glass.geometry.getAttribute("uv2"));
  lightModel(group, [two[0]], null);
  assert.equal(glass.geometry, made, "with one lamp left");
  lightModel(group, two, null);
  lightModel(group, [], null);
  assert.equal(glass.geometry, made, "with none");
  lightModel(group, two, null);
  disposeLampParts(group);
  assert.equal(glass.geometry, made);
  assert.equal(made.getAttribute("uv2"), undefined);
});

test("the colours follow lamps that are moved, also when nothing else changes", () => {
  const { group, glass } = wideGlass();
  lightModel(group, [lamp("light.a", -0.3, red), lamp("light.b", 0.3, blue)], null);
  const before = [...glass.geometry.getAttribute("uv2").array];
  lightModel(group, [lamp("light.a", -0.1, red), lamp("light.b", 0.4, blue)], null);
  assert.notDeepEqual([...glass.geometry.getAttribute("uv2").array], before);
});

test("an unlit material that is called a lamp stays as it was made", () => {
  const { group, left } = model();
  const flat = new Mesh(new BoxGeometry(0.1, 0.1, 0.1), Object.assign(new MeshBasicMaterial({ color: 0x336699 }), { name: "Lamp unlit" }));
  flat.position.set(-0.4, 2, 0);
  group.add(flat);
  assert.equal(lightModel(group, [lamp("light.a", -0.4, red)], null), true);
  assert.equal(flat.material.color.getHex(), 0x336699);
  assert.ok(glow(left).r > 0.9);
});

test("a fixture without a light in the same place leaves the model its own light", () => {
  const { group, left } = model();
  const dead: ModelLamp = { entity: null, at: [-0.4, 2, 0], shine: null };
  lightModel(group, [dead], lamp("light.own", 0, red));
  assert.ok(glow(left).r > 0.9);
  assert.equal(tappedLamp(left, new Vector3(-0.4, 2, 0)), "light.own");
  lightModel(group, [lamp("light.a", -0.4, blue)], lamp("light.own", 0, red));
  assert.equal(glow(left).r, 0, "a lamp with a light goes first");
  lightModel(group, [dead], null);
  assert.equal(tappedLamp(left, new Vector3(-0.4, 2, 0)), null, "without any light the tap is the model's");
});

test("a shade that is hidden takes no tap", () => {
  const { group, left } = model();
  assert.equal(drawn(left), true);
  group.visible = false;
  assert.equal(drawn(left), false);
});
