// Glass and shades of owned 3D models that shine in the true colour and brightness of their bulbs. A part whose material name starts with
// "Lamp" belongs to the lamps of the plan that stand or hang in it; without one, to the light the model itself is linked to. A part with
// two lamps shows both colours, running into each other.

import { Box3, Color, DataTexture, Float32BufferAttribute, LinearFilter, Mesh, SRGBColorSpace, Vector3, type BufferGeometry, type MeshStandardMaterial, type Object3D } from "three";

export type Rgb = [number, number, number];
export interface Shine {
  color: Rgb;
  /** The bulb's brightness as `lightGlow` gives it: 0.2 (barely on) to 1, along a root. */
  level: number;
}
export interface ModelLamp {
  /** The entity a tap on the part switches (null: none). */
  entity: string | null;
  at: Rgb;
  shine: Shine | null;
}
interface LampPart {
  mesh: Mesh<BufferGeometry, MeshStandardMaterial>;
  own: Color;
  /** How the part glows by itself, for as long as no light belongs to it. */
  glow: Pick<MeshStandardMaterial, "emissiveMap" | "envMapIntensity"> & { emissive: Color; kept: unknown };
  key: string;
  texture: DataTexture | null;
  /** The model's own geometry while the part shows a copy with coordinates along its two lamps, and where those are. */
  shared: BufferGeometry | null;
  span: string;
}

const LAMP = /^lamp/i;
/** A lamp this far (m) outside the part or the model still belongs to it. */
const NEAR_PART = 0.05;
const NEAR_MODEL = 0.15;

/**
 * How bright a shade is drawn: even with the brightness that was set, 1 % is almost dark and 50 % is about half. The rest at the lower end
 * keeps a lamp at 1 % apart from one that is off. `level` runs along a root (see `lightGlow`), which is taken back here.
 */
export const shadeLevel = (level: number): number => 0.12 + 0.88 * Math.min(1, Math.max(0, (level - 0.2) / 0.8)) ** 2;

/**
 * The level for the shade of a flickering lamp, from its steady `base` and the moment's `level`. Dark orange looks brown, so a flame is drawn
 * brighter than an even light and only dips a little; otherwise its glass would look unlit.
 */
export function flameLevel(base: number, level: number): number {
  const k = Math.sqrt(shadeLevel(base)) * (1 - 0.4 * (1 - Math.min(1, level / Math.max(base, 0.01))));
  return 0.2 + 0.8 * Math.sqrt(Math.max(0, k - 0.12) / 0.88);
}

/** The lamps of one part: those inside it (at most the two farthest apart), else the nearest in the model. */
export function lampsOf<T extends { at: Rgb }>(part: Box3, model: Box3, lamps: readonly T[]): T[] {
  const inside = (box: Box3, by: number) => lamps.filter((l) => l.at[0] > box.min.x - by && l.at[0] < box.max.x + by && l.at[2] > box.min.z - by && l.at[2] < box.max.z + by && l.at[1] > model.min.y - 0.5 && l.at[1] < model.max.y + 0.5);
  const flat = (a: Rgb, b: Rgb) => Math.hypot(a[0] - b[0], a[2] - b[2]);
  const over = inside(part, NEAR_PART);
  // two shades one above the other on a floor lamp: each takes the lamp at its own height
  const level = over.filter((l) => l.at[1] > part.min.y - NEAR_PART && l.at[1] < part.max.y + NEAR_PART);
  const middle = part.getCenter(new Vector3());
  // (a lamp's own height is the bulb's, often a little above or below its shade: then the nearer one counts, and only what hangs beside it)
  const own = level.length ? level : over.sort((a, b) => Math.abs(a.at[1] - middle.y) - Math.abs(b.at[1] - middle.y)).filter((l, _, [next]) => Math.abs(l.at[1] - next.at[1]) < 0.3);
  if (own.length > 1) {
    let pair: [T, T] = [own[0], own[1]];
    for (const a of own) for (const b of own) if (flat(a.at, b.at) > flat(pair[0].at, pair[1].at)) pair = [a, b];
    return flat(pair[0].at, pair[1].at) > 0.02 ? pair : [pair[0]];
  }
  if (own.length) return own;
  const near = inside(model, NEAR_MODEL).sort((a, b) => Math.hypot(a.at[0] - middle.x, a.at[1] - middle.y, a.at[2] - middle.z) - Math.hypot(b.at[0] - middle.x, b.at[1] - middle.y, b.at[2] - middle.z));
  return near.slice(0, 1);
}

/** The colours along a part with two lamps, sRGB bytes with alpha. */
export function blendStrip(a: Shine | null, b: Shine | null, n = 64): Uint8Array {
  const out = new Uint8Array(n * 4);
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) / n;
    for (let k = 0; k < 3; k++) {
      const sum = [a, b].reduce((s, l, side) => s + (l ? l.color[k] * shadeLevel(l.level) * Math.exp(-((x - side) ** 2) / 0.28) : 0), 0);
      out[i * 4 + k] = 255 * Math.min(1, sum);
    }
    out[i * 4 + 3] = 255;
  }
  return out;
}

function partsOf(group: Object3D): LampPart[] {
  let parts = group.userData.lampParts as LampPart[] | undefined;
  if (!parts) {
    parts = [];
    group.traverse((o) => {
      const mesh = o as LampPart["mesh"];
      // (a material without light of its own, as three.js makes of an unlit one, always looks the way it was made)
      if (!mesh.isMesh || !LAMP.test(mesh.material.name ?? "") || !mesh.material.emissive) return;
      const { color, emissive, emissiveMap, envMapIntensity, userData } = mesh.material;
      parts!.push({ mesh, own: color.clone(), glow: { emissive: emissive.clone(), emissiveMap, envMapIntensity, kept: userData.nfEmissive }, key: "", texture: null, shared: null, span: "" });
    });
    group.userData.lampParts = parts;
  }
  return parts;
}

/** Lights the lamp parts of a placed model; `own` stands for the light the model itself is linked to. True when a light belongs to one of its parts. */
export function lightModel(group: Object3D, lamps: readonly ModelLamp[], own: ModelLamp | null): boolean {
  const parts = partsOf(group);
  if (!parts.length) return false;
  group.updateWorldMatrix(true, true);
  const model = new Box3().setFromObject(group);
  // a lamp without a light is no reason to leave out the light the model itself is linked to
  const working = own ? lamps.filter((l) => l.entity || l.shine) : lamps;
  let any = false;
  for (const part of parts) {
    const { mesh } = part;
    const found = lampsOf(new Box3().setFromObject(mesh), model, working);
    const list = found.length ? found : own ? [own] : [];
    mesh.userData.lamps = list;
    any ||= list.length > 0;
    const places = list.length === 2 ? list.map((l) => [l.at[0], l.at[2]].map((v) => Math.round(v * 1000))) : [];
    const key = list.length && JSON.stringify([places, list.map((l) => l.shine && [l.shine.level, ...l.shine.color].map((v) => Math.round(v * 200)))]);
    if ((key || "") !== part.key) {
      part.key = key || "";
      if (key) paint(part, list);
      else release(part);
    }
  }
  return any;
}

/** A part that only happens to be called "Lamp", or whose light is gone, looks the way the model was made. */
function release(part: LampPart): void {
  const { mesh, own, glow } = part;
  unstretch(part);
  const mat = mesh.material;
  mat.color.copy(own);
  mat.emissive.copy(glow.emissive);
  if (mat.emissiveMap !== glow.emissiveMap) mat.needsUpdate = true;
  mat.emissiveMap = glow.emissiveMap;
  mat.envMapIntensity = glow.envMapIntensity;
  mat.userData.nfEmissive = glow.kept;
  mat.userData.nfLamp = false;
}

function paint(part: LampPart, lamps: readonly ModelLamp[]): void {
  const mat = part.mesh.material;
  const lit = lamps.some((l) => l.shine);
  // lit from inside, the glass shows the bulb's colour and hardly any of the room's light
  mat.color.copy(part.own).multiplyScalar(lit ? 0.06 : 1);
  mat.envMapIntensity = lit ? 0.1 : part.glow.envMapIntensity;
  if (lamps.length === 2) {
    const channel = stretch(part, lamps[0].at, lamps[1].at);
    const strip = blendStrip(lamps[0].shine, lamps[1].shine);
    if (!part.texture) {
      part.texture = new DataTexture(strip, strip.length / 4, 1);
      part.texture.colorSpace = SRGBColorSpace;
      part.texture.minFilter = part.texture.magFilter = LinearFilter;
    } else part.texture.image.data!.set(strip);
    part.texture.needsUpdate = true;
    if (mat.emissiveMap !== part.texture || part.texture.channel !== channel) mat.needsUpdate = true;
    part.texture.channel = channel;
    mat.emissiveMap = part.texture;
    mat.emissive.setScalar(lit ? 1 : 0);
  } else {
    const shine = lamps[0].shine;
    unstretch(part);
    if (mat.emissiveMap) {
      mat.emissiveMap = null;
      mat.needsUpdate = true;
    }
    const k = shine ? shadeLevel(shine.level) : 0;
    mat.emissive.setRGB(...((shine?.color ?? [0, 0, 0]).map((c) => c * k) as Rgb), SRGBColorSpace);
  }
  // the viewer leaves this glow alone when it tints the model (tintMeshes)
  mat.userData.nfLamp = true;
}

/**
 * Texture coordinates along the line between two lamps, in a set the model does not use itself (the last one when it uses all four). The
 * geometry belongs to the shared model, so the part gets a copy. Returns the number of the set.
 */
function stretch(part: LampPart, a: Rgb, b: Rgb): number {
  const { mesh } = part;
  const made = part.shared ?? mesh.geometry;
  const channel = [1, 2, 3].find((n) => !made.getAttribute(`uv${n}`)) ?? 3;
  const key = `${a},${b}`;
  if (key === part.span) return channel;
  if (!part.shared) {
    part.shared = mesh.geometry;
    mesh.geometry = mesh.geometry.clone();
  }
  part.span = key;
  const position = mesh.geometry.getAttribute("position");
  const uv = new Float32Array(position.count * 2);
  const [dx, dz] = [b[0] - a[0], b[2] - a[2]];
  const p = new Vector3();
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
    uv[i * 2] = ((p.x - a[0]) * dx + (p.z - a[2]) * dz) / (dx * dx + dz * dz || 1);
    uv[i * 2 + 1] = 0.5;
  }
  mesh.geometry.setAttribute(`uv${channel}`, new Float32BufferAttribute(uv, 2));
  return channel;
}

/** Back to the model's own geometry, with the texture coordinates it was made with. */
function unstretch(part: LampPart): void {
  if (!part.shared) return;
  part.mesh.geometry.dispose();
  part.mesh.geometry = part.shared;
  part.shared = null;
  part.span = "";
}

/** Whether an object is in the picture: a lamp hidden above cut walls is still found by a ray. */
export function drawn(o: Object3D | null): boolean {
  for (let at = o; at; at = at.parent) if (!at.visible) return false;
  return true;
}

/** The light under a tap on a lamp part: of two, the nearer one. */
export function tappedLamp(o: Object3D, point: Vector3): string | null {
  const lamps = (o.userData.lamps ?? []) as ModelLamp[];
  const far = (l: ModelLamp) => Math.hypot(l.at[0] - point.x, l.at[2] - point.z);
  return [...lamps].sort((a, b) => far(a) - far(b))[0]?.entity ?? null;
}

export function disposeLampParts(group: Object3D): void {
  for (const part of (group.userData.lampParts ?? []) as LampPart[]) {
    part.texture?.dispose();
    unstretch(part);
  }
}
