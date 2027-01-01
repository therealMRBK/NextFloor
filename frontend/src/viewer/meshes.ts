// Owned 3D models (binary glTF) shown instead of a pack item's simple parts.
//
// The files live on the user's Home Assistant, never in NextFloor. A model is loaded once per page and shared
// by all viewers; every placed item gets a light copy of its own, so its paint colour can differ.

import {
  Box3,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  PMREMGenerator,
  type BufferGeometry,
  type Material,
  type Object3D,
  type Texture,
  type WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { getMeshSource, markMeshReady } from "../packs.ts";
import { SHADOW_GLSL, realDefine, realPass, shadowUniforms } from "./scene/sun-shadow.ts";

interface LoadedMesh {
  root: Object3D;
  /** Size of the model as it is (width, height, depth in metres). */
  size: [number, number, number];
}

const cache = new Map<string, Promise<LoadedMesh | null>>();
const loaded = new Map<string, LoadedMesh>();

/** Smooth shading with creases: the model comes without normals (they are cheap to recompute and keep the file small). */
const CREASE = (50 * Math.PI) / 180;

function prepare(root: Object3D): void {
  root.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    const g = mesh.geometry as BufferGeometry;
    const m = mesh.material as MeshStandardMaterial;
    const name = m.name ?? "";
    // paint: the body colour is swapped per item
    mesh.userData.paint = !!m.userData?.paint || /^Paint/.test(name);
    if (!g.getAttribute("normal")) {
      // the body is one smooth skin; everything else keeps its edges
      if (mesh.userData.paint) g.computeVertexNormals();
      else mesh.geometry = toCreasedNormals(g, CREASE);
    }
    // the loader flags models without normals as flat-shaded: ours get smooth ones below
    m.flatShading = false;
    const glass = /glass/i.test(name);
    m.metalness = mesh.userData.paint ? 0.55 : glass ? 0 : Math.min(m.metalness ?? 0, 0.4);
    m.roughness = mesh.userData.paint ? 0.28 : glass ? 0.05 : Math.max(m.roughness ?? 0.6, 0.45);
    if (glass) {
      m.transparent = true;
      m.depthWrite = false;
      m.opacity = Math.max(m.opacity, 0.9);
    }
  });
}

/** Load a model (once); false when the host has none or it is broken. */
export function loadMesh(id: string): Promise<boolean> {
  let p = cache.get(id);
  if (!p) {
    const source = getMeshSource();
    if (!source) return Promise.resolve(false);
    p = Promise.resolve()
      .then(() => source(id))
      .then(
        (data) =>
          data &&
          new Promise<LoadedMesh | null>((resolve) => {
            new GLTFLoader().parse(
              data,
              "",
              (gltf) => {
                prepare(gltf.scene);
                const box = new Box3().setFromObject(gltf.scene);
                const size: [number, number, number] = [box.max.x - box.min.x, box.max.y - box.min.y, box.max.z - box.min.z];
                // feet on the floor, centred on its footprint
                gltf.scene.position.set(-(box.max.x + box.min.x) / 2, -box.min.y, -(box.max.z + box.min.z) / 2);
                const root = new Group();
                root.add(gltf.scene);
                loaded.set(id, { root, size });
                markMeshReady(id);
                resolve({ root, size });
              },
              () => resolve(null),
            );
          }),
      )
      .catch(() => null);
    cache.set(id, p);
  }
  return p.then((m) => !!m);
}

/** Forget models that could not be loaded, to try again (the host's login may have changed). */
export function retryMeshes(): void {
  for (const [id, p] of cache) if (!loaded.has(id)) void p.then(() => cache.delete(id));
}

export interface MeshPlacement {
  x: number;
  z: number;
  y: number;
  /** Turn around the vertical axis in degrees (as furniture.rotation). */
  rotation: number;
  mirror?: boolean;
  w: number;
  d: number;
  h: number;
  /** Colour of the body paint (hex like "#c01020"), or null for the model's own. */
  paint: string | null;
}

/** A copy of a loaded model for one placed item (null while it is not loaded). */
export function instantiateMesh(id: string, at: MeshPlacement): Group | null {
  const m = loaded.get(id);
  if (!m) return null;
  const root = m.root.clone(true);
  const own: Material[] = [];
  root.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    const mat = (mesh.material as MeshStandardMaterial).clone();
    receiveSunShadow(mat);
    if (mesh.userData.paint && at.paint) mat.color = new Color(at.paint);
    mesh.material = mat;
    own.push(mat);
  });
  const g = new Group();
  g.add(root);
  // the item's box is the model's: it stretches to the width, depth and height of the furniture
  g.scale.set((at.mirror ? -1 : 1) * (at.w / m.size[0]), at.h / m.size[1], at.d / m.size[2]);
  g.position.set(at.x, at.y, at.z);
  g.rotation.y = (-at.rotation * Math.PI) / 180;
  g.userData.own = own;
  return g;
}

/**
 * The front of a placed model's display (a part or material whose name starts with "Screen"), in the furniture's frame; null without one.
 * A part made of several materials is a group of meshes: then the display is all of them together.
 */
export function modelScreen(g: Object3D): { x0: number; x1: number; y0: number; y1: number; z: number } | null {
  const named = (name: string | undefined) => /^screen/i.test(name ?? "");
  let screen: Object3D | null = null;
  g.traverse((o) => {
    if (!screen && o !== g && (named(o.name) || ((o as Mesh).isMesh && named(((o as Mesh).material as Material).name)))) screen = o;
  });
  if (!screen) return null;
  // the furniture's frame: its place and turn, but in metres and at the floor
  g.updateMatrixWorld(true);
  const frame = new Matrix4().makeRotationY(g.rotation.y).setPosition(g.position.x, 0, g.position.z);
  if (g.parent) frame.premultiply(g.parent.matrixWorld);
  frame.invert();
  const box = new Box3();
  (screen as Object3D).traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    mesh.geometry.computeBoundingBox();
    box.union(mesh.geometry.boundingBox!.clone().applyMatrix4(mesh.matrixWorld.clone().premultiply(frame)));
  });
  return box.isEmpty() ? null : { x0: box.min.x, x1: box.max.x, y0: box.min.y, y1: box.max.y, z: box.max.z };
}

/** Free the materials of a copy made by instantiateMesh (geometry and textures belong to the shared model). */
export function disposeMeshInstance(g: Object3D): void {
  for (const m of (g.userData.own ?? []) as Material[]) m.dispose();
}

/** Light and reflections for the models; the rest of the scene is unlit, so they only touch these. */
export function addMeshLighting(parent: Object3D, renderer: WebGLRenderer): { env: Texture; sun: DirectionalLight; dispose: () => void } {
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  const sky = new HemisphereLight(0xffffff, 0x8a93a6, 0.9);
  const sun = new DirectionalLight(0xffffff, 1.6);
  sun.position.set(-4, 9, 6);
  parent.add(sky, sun);
  return {
    env,
    sun,
    dispose: () => {
      env.dispose();
      sky.removeFromParent();
      sun.removeFromParent();
    },
  };
}

/** Set the reflection map on every material of a copy. */
export function applyEnvironment(g: Object3D, env: Texture): void {
  for (const m of (g.userData.own ?? []) as MeshStandardMaterial[]) {
    m.envMap = env;
    m.envMapIntensity = 0.9;
  }
}

/** The models take the sun shadow of the realistic look on their direct light (off in the other looks, see shadowUniforms). */
function receiveSunShadow(m: MeshStandardMaterial): void {
  const previous = m.onBeforeCompile.bind(m);
  m.onBeforeCompile = (shader, renderer) => {
    previous(shader, renderer);
    Object.assign(shader.uniforms, shadowUniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vNfW;\nvarying vec3 vNfN;")
      .replace("#include <project_vertex>", "#include <project_vertex>\n  vNfW = (modelMatrix * vec4(transformed, 1.0)).xyz;\n  vNfN = normalize(mat3(modelMatrix) * objectNormal);");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `${realDefine()}#include <common>\nvarying vec3 vNfW;\nvarying vec3 vNfN;\n${SHADOW_GLSL}`)
      .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n  { vec3 nfN = normalize(vNfN); float nfSh = nfSunShadow(vNfW, nfN); reflectedLight.directDiffuse *= nfSh; reflectedLight.directSpecular *= nfSh; reflectedLight.indirectDiffuse *= mix(0.55, 1.0, nfSkyLight(vNfW, nfN)); }");
  };
  m.customProgramCacheKey = () => `nf-mesh-sun-shadow${realPass.on ? "-real" : ""}`;
}
