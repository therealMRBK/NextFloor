/**
 * The display of a wall thermostat: the room's temperature, the humidity, the target and what it does right now, with an orange ring while
 * it heats and a blue one while it cools. Drawn onto the item's screen part, whatever its proportions.
 */
import { CanvasTexture, Group, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, type Scene } from "three";
import type { Tone } from "../live/thermostat.ts";
import { DROP, drop } from "./water-drop.ts";
import type { FloorLift } from "./live-energy.ts";

export interface ThermostatText {
  now: string;
  humidity: string;
  /** The word before the targets. */
  set: string;
  targets: { text: string; tone: Tone }[];
  word: string;
  tone: Tone;
  running: boolean;
}
export interface LiveThermostat {
  id: string;
  floorId: string;
  x: number;
  z: number;
  rotation: number;
  /** The display in the furniture's frame (see LiveScreen.rect). */
  rect: { x0: number; x1: number; y0: number; y1: number; z: number };
  text: ThermostatText;
}

const COLOR: Record<Tone, string> = { heat: "#ff8a1f", cool: "#3fa2ff", idle: "#8b939c", plain: "#ffffff" };
const SOFT = "#c3c9cf";
const FONT = "Figtree, Roboto, sans-serif";
/** In front of the display, so that it does not flicker. */
const FRONT = 0.004;

interface View {
  mesh: Mesh<PlaneGeometry, MeshBasicMaterial>;
  canvas: HTMLCanvasElement;
  texture: CanvasTexture;
  sig: string;
  item: LiveThermostat;
}

function draw(g: CanvasRenderingContext2D, t: ThermostatText): void {
  const { width: S, height: H } = g.canvas;
  const mid = S / 2;
  // the corners outside the ring stay empty: a case with round corners shows there
  g.clearRect(0, 0, S, H);
  g.save();
  g.beginPath();
  g.roundRect(0, 0, S, H, S * 0.22);
  g.clip();
  g.fillStyle = "#050608";
  g.fillRect(0, 0, S, H);
  if (t.running) {
    const glow = g.createRadialGradient(mid, H / 2, S * 0.25, mid, H / 2, Math.max(S, H) * 0.62);
    glow.addColorStop(0, "rgba(0,0,0,0)");
    glow.addColorStop(1, COLOR[t.tone]);
    g.globalAlpha = 0.55;
    g.fillStyle = glow;
    g.fillRect(0, 0, S, H);
    g.globalAlpha = 1;
  }
  // the ring: thick and coloured while it runs, thin and grey at rest
  g.strokeStyle = COLOR[t.tone];
  g.lineWidth = S * (t.running ? 0.045 : 0.014);
  g.beginPath();
  g.roundRect(S * 0.05, S * 0.05, S * 0.9, H - S * 0.1, S * 0.17);
  g.stroke();
  g.restore();
  g.textBaseline = "middle";
  // a square display has less height for the same lines
  const line = Math.min(1, H / S / 1.3);
  const row = (parts: [string, string][], y: number, size: number, weight: number, lead = 0) => {
    let px = S * size * line;
    const width = () => ((g.font = `${weight} ${px}px ${FONT}`), parts.reduce((w, p) => w + g.measureText(p[0]).width, lead * px));
    while (width() > S * 0.78 && px > 12) px *= 0.94;
    let x = mid - width() / 2;
    if (lead) {
      g.fillStyle = parts[0][1];
      drop(g, x, y, px);
      x += lead * px;
    }
    for (const [text, color] of parts) {
      g.fillStyle = color;
      g.fillText(text, x, y);
      x += g.measureText(text).width;
    }
  };
  g.textAlign = "left";
  row([[t.word, t.running ? COLOR[t.tone] : SOFT]], H * 0.17, 0.13, 700);
  row([[t.now, "#ffffff"]], H * 0.4, 0.42, 700);
  if (t.humidity) row([[t.humidity, "#9fd4ff"]], H * 0.64, 0.22, 600, DROP);
  if (t.targets.length) row([[`${t.set} `, SOFT], ...t.targets.flatMap((p, i) => [...(i ? [[" – ", SOFT] as [string, string]] : []), [p.text, COLOR[p.tone]] as [string, string]])], H * 0.83, 0.16, 600);
}

export class ThermostatLayer {
  readonly group = new Group();
  private readonly scene: Scene;
  private readonly lift: FloorLift;
  private views = new Map<string, View>();

  constructor(scene: Scene, lift: FloorLift) {
    this.scene = scene;
    this.lift = lift;
    this.group.name = "live-thermostats";
    scene.add(this.group);
  }

  set(list: LiveThermostat[]): void {
    const keep = new Set(list.map((s) => s.id));
    for (const [id, v] of this.views) if (!keep.has(id)) this.drop(id, v);
    for (const item of list) {
      const { x0, x1, y0, y1 } = item.rect;
      const height = Math.round(Math.min(1024, Math.max(160, (512 * (y1 - y0)) / (x1 - x0))));
      const sig = JSON.stringify([height, item.text]);
      let v = this.views.get(item.id);
      if (v && v.canvas.height !== height) {
        this.drop(item.id, v);
        v = undefined;
      }
      if (!v) {
        const canvas = document.createElement("canvas");
        canvas.width = 512;
        canvas.height = height;
        const texture = new CanvasTexture(canvas);
        texture.colorSpace = SRGBColorSpace;
        texture.anisotropy = 8;
        const mesh = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false }));
        mesh.renderOrder = 6;
        this.group.add(mesh);
        v = { mesh, canvas, texture, sig: "", item };
        this.views.set(item.id, v);
      }
      v.item = item;
      if (v.sig !== sig) {
        v.sig = sig;
        draw(v.canvas.getContext("2d")!, item.text);
        v.texture.needsUpdate = true;
      }
    }
    this.step();
  }

  /** Follows the floors as they lift and slide. */
  step(): void {
    for (const { mesh, item } of this.views.values()) {
      const { rect: r } = item;
      const a = (item.rotation * Math.PI) / 180;
      const l = this.lift(item.floorId);
      const [lx, lz] = [(r.x0 + r.x1) / 2, r.z + FRONT];
      mesh.position.set(item.x + lx * Math.cos(a) - lz * Math.sin(a), l.y + (r.y0 + r.y1) / 2, item.z + lx * Math.sin(a) + lz * Math.cos(a));
      mesh.rotation.set(0, -a, 0);
      mesh.scale.set(r.x1 - r.x0, r.y1 - r.y0, 1);
      mesh.visible = l.visible;
    }
  }

  private drop(id: string, v: View): void {
    this.group.remove(v.mesh);
    v.mesh.geometry.dispose();
    v.mesh.material.dispose();
    v.texture.dispose();
    this.views.delete(id);
  }

  dispose(): void {
    for (const [id, v] of this.views) this.drop(id, v);
    this.scene.remove(this.group);
  }
}
