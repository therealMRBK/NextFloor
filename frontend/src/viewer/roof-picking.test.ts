import assert from "node:assert/strict";
import test from "node:test";
import { DoubleSide, Group, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry } from "three";
import { NextFloorViewer } from "./viewer3d.ts";

test("tapping a roof-window hit surface opens its linked shutter entity (#190)", () => {
  const viewer = Object.create(NextFloorViewer.prototype) as unknown as {
    camera: PerspectiveCamera;
    renderer: { domElement: { getBoundingClientRect: () => { width: number; height: number } } };
    roof: { group: Group };
    pickFurniture: Map<string, string>;
    meshes: never[];
    activeFloors: () => never[];
    furnish: boolean;
    flashes: Map<string, number>;
    options: { onDeviceTap?: (entity: string, x: number, y: number) => void };
    invalidate: () => void;
    onTap: (x: number, y: number) => void;
  };
  const camera = new PerspectiveCamera(50, 1, 0.1, 20);
  camera.position.set(0, 0, 5);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const roof = new Group();
  const part = new Group();
  const window = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ side: DoubleSide, colorWrite: false, depthWrite: false }));
  window.userData.roofWindowTarget = "roof-window:skylight";
  part.add(window);
  roof.add(part);
  roof.updateMatrixWorld(true);
  let tapped: string | null = null;

  Object.assign(viewer, {
    camera,
    renderer: { domElement: { getBoundingClientRect: () => ({ width: 100, height: 100 }) } },
    roof: { group: roof },
    pickFurniture: new Map([["roof-window:skylight", "cover.skylight"]]),
    meshes: [],
    activeFloors: () => [],
    furnish: false,
    flashes: new Map(),
    options: { onDeviceTap: (entity: string) => { tapped = entity; } },
    invalidate: () => undefined,
  });

  viewer.onTap(50, 50);

  assert.equal(tapped, "cover.skylight");
});
