/**
 * Washing machines and dryers that show what they do: a round display on the door (the stage as a symbol, the time left and a ring that
 * fills), and a sign that floats above the machine. Machines that stand on or beside each other share one sign.
 */
import { CanvasTexture, CircleGeometry, Group, Mesh, MeshBasicMaterial, Sprite, SpriteMaterial, SRGBColorSpace, type Scene } from "three";
import { minutesText } from "../entities/household.ts";
import { laundryNow, underway, type LaundryNow, type LaundryStage } from "../entities/laundry.ts";
import type { HomeAssistant } from "../types.ts";
import type { FloorLift } from "./live-energy.ts";

/** A machine as the plan knows it; the viewer finds its door. */
export interface LaundryInput {
  id: string;
  furnitureId: string;
  floorId: string;
  /** Which half of an own model the machine is: 0 the lower, 1 the upper, null = the piece is one machine. */
  half: 0 | 1 | null;
  /** The entity it is linked to; the others of its device tell the rest. */
  entity: string;
  /** Its power sensor shows that it works. */
  draws: boolean;
  name: string;
  dryer: boolean;
  door: boolean;
  sign: boolean;
}

/** The machines that can be read right now, and whether one of them is in a programme (read them again as time goes by). */
export function readLaundry(hass: HomeAssistant, list: readonly LaundryInput[], now = Date.now()): { machines: (LaundryInput & Pick<LaundryMachine, "now" | "time">)[]; running: boolean } {
  const machines = list.flatMap((m) => {
    const read = laundryNow(hass, m.entity, m.draws, now);
    return read ? [{ ...m, now: read, time: read.minutes === null ? "" : minutesText(read.minutes) }] : [];
  });
  return { machines, running: machines.some((m) => underway(m.now)) };
}

export interface LaundryMachine {
  id: string;
  floorId: string;
  name: string;
  now: LaundryNow;
  /** The time left as text ("" without one). */
  time: string;
  dryer: boolean;
  door: boolean;
  sign: boolean;
  /** The middle of the door's front, the way it looks (degrees), the door's radius and the machine's top above the floor. */
  x: number;
  y: number;
  z: number;
  rotation: number;
  radius: number;
  top: number;
  /** Where the machine stands: a sign floats over its middle. */
  mx: number;
  mz: number;
}

const DEG = Math.PI / 180;
const SIZE = 512;
/** Machines closer than this share a sign. */
const TOGETHER = 0.9;
/** Width of the sign in metres, large enough to read from across the floor. */
const SIGN = 0.94;
/** How much nearer to the camera than the machine the sign is drawn (m), less than to the far side of a wall. */
const NEARER = 0.4;
const FONT = "Figtree, Roboto, sans-serif";
const BACK = "#07090c";
const [GREEN, GREY, AMBER] = ["#5fd38a", "#9aa3ab", "#ffd24a"];

const colorOf = (m: LaundryMachine): string =>
  ({ done: GREEN, on: GREEN, off: GREY, pause: AMBER, cool: "#8fdcff" } as Partial<Record<LaundryStage, string>>)[m.now.stage] ?? (m.dryer ? "#ffa033" : "#4db5ff");

type G = CanvasRenderingContext2D;
const line = (g: G, ...points: number[]) => {
  g.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) g.lineTo(points[i], points[i + 1]);
};
const ring = (g: G, r: number, x = 0, y = 0) => {
  g.moveTo(x + r, y);
  g.arc(x, y, r, 0, Math.PI * 2);
};
const wave = (g: G, y: number, half: number) => {
  g.moveTo(-half, y);
  const w = (half * 2) / 3;
  for (let x = -half; x < half - 1; x += w) g.bezierCurveTo(x + w * 0.3, y - 11, x + w * 0.7, y + 11, x + w, y);
};
const tub = (g: G, top: number) => line(g, -44, top, -33, 42, 33, 42, 44, top);
const power = (g: G, r: number) => {
  line(g, 0, -r * 1.12, 0, -r * 0.05);
  g.moveTo(r * 0.62, -r * 0.72);
  g.arc(0, 0, r * 0.95, -0.86, Math.PI + 0.86);
};

/** The symbols as lines in a box from -50 to 50; those that return true are filled instead. */
const SYMBOLS: Record<LaundryStage, (g: G) => boolean | void> = {
  off(g) {
    power(g, 36);
    line(g, -40, -40, 40, 40);
  },
  // a lit button
  on(g) {
    ring(g, 46);
    g.fill();
    g.beginPath();
    g.strokeStyle = BACK;
    power(g, 24);
  },
  run(g) {
    for (const from of [0.35, Math.PI + 0.35]) {
      const to = from + 2.4;
      g.moveTo(38 * Math.cos(from), 38 * Math.sin(from));
      g.arc(0, 0, 38, from, to);
      const [x, y] = [38 * Math.cos(to), 38 * Math.sin(to)];
      for (const k of [-0.85, 0.55]) line(g, x, y, x + 19 * Math.sin(to + k), y - 19 * Math.cos(to + k));
    }
  },
  sense(g) {
    ring(g, 28, -9, -9);
    line(g, 12, 12, 42, 42);
  },
  wash(g) {
    tub(g, -30);
    wave(g, -8, 37);
    wave(g, 14, 32);
  },
  rinse(g) {
    tub(g, 0);
    wave(g, 16, 36);
    g.stroke();
    g.beginPath();
    for (const [x, y] of [[-22, -18], [0, -28], [22, -18]]) {
      g.moveTo(x, y - 16);
      g.quadraticCurveTo(x + 12, y, x, y + 8);
      g.quadraticCurveTo(x - 12, y, x, y - 16);
    }
    return true;
  },
  spin(g) {
    for (let i = 0; i <= 90; i++) {
      const [t, r] = [(i / 90) * Math.PI * 5, 3 + (i / 90) * 41];
      g[i ? "lineTo" : "moveTo"](r * Math.cos(t), r * Math.sin(t));
    }
  },
  dry(g) {
    g.lineWidth = 7;
    g.roundRect(-42, -42, 84, 84, 8);
    ring(g, 31);
    for (const x of [-12, 0, 12]) {
      g.moveTo(x, 14);
      g.bezierCurveTo(x - 9, 5, x + 9, -5, x, -14);
    }
  },
  cool(g) {
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 + Math.PI / 6;
      const [c, s] = [Math.cos(a), Math.sin(a)];
      line(g, 0, 0, 44 * c, 44 * s);
      line(g, 26 * c + 15 * Math.cos(a - 0.8), 26 * s + 15 * Math.sin(a - 0.8), 26 * c, 26 * s, 26 * c + 15 * Math.cos(a + 0.8), 26 * s + 15 * Math.sin(a + 0.8));
    }
  },
  pause(g) {
    g.rect(-28, -34, 18, 68);
    g.rect(10, -34, 18, 68);
    return true;
  },
  done: (g) => line(g, -36, 4, -10, 30, 38, -28),
};

function symbol(g: G, stage: LaundryStage, x: number, y: number, size: number, color: string): void {
  g.save();
  g.translate(x, y);
  g.scale(size / 100, size / 100);
  g.strokeStyle = g.fillStyle = color;
  g.lineWidth = stage === "done" ? 13 : 8;
  g.lineCap = g.lineJoin = "round";
  g.beginPath();
  if (SYMBOLS[stage](g)) g.fill();
  else g.stroke();
  g.restore();
}

/** Text no wider than `max`, as large as fits. */
function write(g: G, text: string, x: number, y: number, px: number, max: number, color: string): void {
  g.font = `700 ${px}px ${FONT}`;
  g.font = `700 ${Math.floor(px * Math.min(1, max / (g.measureText(text).width || 1)))}px ${FONT}`;
  g.fillStyle = color;
  g.fillText(text, x, y);
}

/** How much of the programme is done, as a ring that fills. */
function progressRing(g: G, x: number, y: number, r: number, width: number, m: LaundryMachine): void {
  g.lineWidth = width;
  g.lineCap = "round";
  for (const [part, stroke] of [[1, "#262c33"], [m.now.part ?? 0, colorOf(m)]] as const) {
    if (part <= 0) continue;
    g.strokeStyle = stroke;
    g.beginPath();
    g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * part);
    g.stroke();
  }
}

function drawDoor(g: G, m: LaundryMachine): void {
  const [mid, r, color] = [SIZE / 2, SIZE * 0.45, colorOf(m)];
  g.fillStyle = BACK;
  g.fillRect(0, 0, SIZE, SIZE);
  progressRing(g, mid, mid, r, SIZE * 0.05, m);
  symbol(g, m.now.stage, mid, SIZE * (m.time ? 0.41 : 0.5), SIZE * (m.time ? 0.46 : 0.54), color);
  g.textAlign = "center";
  g.textBaseline = "middle";
  if (m.time) write(g, m.time, mid, SIZE * 0.76, SIZE * 0.15, SIZE * 0.56, "#ffffff");
}

const ROW = 190;

function drawSign(g: G, machines: LaundryMachine[]): void {
  const h = machines.length * ROW;
  g.clearRect(0, 0, SIZE, h);
  g.fillStyle = "rgba(18,22,28,0.85)";
  g.beginPath();
  g.roundRect(2, 2, SIZE - 4, h - 4, 44);
  g.fill();
  g.textBaseline = "middle";
  g.textAlign = "left";
  machines.forEach((m, i) => {
    const y = ROW * (i + 0.5);
    // the door shows how far the programme is; a sign without one does it itself, around the symbol
    const ringed = !m.door && m.now.part !== null && underway(m.now);
    if (ringed) progressRing(g, 104, y, 82, 11, m);
    symbol(g, m.now.stage, 104, y, ringed ? 104 : 142, colorOf(m));
    write(g, m.name, 204, y - (m.time ? 38 : 0), 56, SIZE - 226, "#dfe5ea");
    if (m.time) write(g, m.time, 204, y + 36, 82, SIZE - 226, "#ffffff");
  });
}

/** Machines that stand together, the upper one first. */
export function laundryGroups(machines: readonly LaundryMachine[]): LaundryMachine[][] {
  const groups: LaundryMachine[][] = [];
  for (const m of machines) {
    const near = groups.find((g) => g.some((o) => o.floorId === m.floorId && Math.hypot(o.mx - m.mx, o.mz - m.mz) < TOGETHER));
    if (near) near.push(m);
    else groups.push([m]);
  }
  for (const g of groups) g.sort((a, b) => b.y - a.y);
  return groups;
}

interface Plate {
  mesh: Mesh<CircleGeometry, MeshBasicMaterial> | Sprite;
  canvas: HTMLCanvasElement;
  texture: CanvasTexture;
  sig: string;
  floorId: string;
  y: number;
}

export class LaundryLayer {
  readonly group = new Group();
  private readonly scene: Scene;
  private readonly lift: FloorLift;
  private plates = new Map<string, Plate>();

  constructor(scene: Scene, lift: FloorLift) {
    this.scene = scene;
    this.lift = lift;
    this.group.name = "live-laundry";
    scene.add(this.group);
  }

  set(machines: LaundryMachine[]): void {
    const keep = new Set<string>();
    for (const m of machines) {
      if (!m.door) continue;
      const p = this.plate(`door:${m.id}`, SIZE, false, keep);
      this.paint(p, [m], (g) => drawDoor(g, m));
      p.mesh.position.set(m.x, 0, m.z);
      p.mesh.rotation.set(0, -m.rotation * DEG, 0);
      p.mesh.scale.setScalar(m.radius);
      Object.assign(p, { floorId: m.floorId, y: m.y });
    }
    for (const rows of laundryGroups(machines.filter((m) => m.sign))) {
      const height = (SIGN * rows.length * ROW) / SIZE;
      const p = this.plate(`sign:${rows.length}:${rows[0].id}`, rows.length * ROW, true, keep);
      this.paint(p, rows, (g) => drawSign(g, rows));
      const middle = (key: "mx" | "mz") => rows.reduce((sum, m) => sum + m[key], 0) / rows.length;
      p.mesh.position.set(middle("mx"), 0, middle("mz"));
      p.mesh.scale.set(SIGN, height, 1);
      Object.assign(p, { floorId: rows[0].floorId, y: Math.max(...rows.map((m) => m.top)) + height / 2 + 0.04 });
    }
    for (const [key, p] of this.plates) if (!keep.has(key)) this.drop(key, p);
    this.step();
  }

  private plate(key: string, height: number, sign: boolean, keep: Set<string>): Plate {
    keep.add(key);
    let p = this.plates.get(key);
    if (!p) {
      const canvas = document.createElement("canvas");
      canvas.width = SIZE;
      canvas.height = height;
      const texture = new CanvasTexture(canvas);
      texture.colorSpace = SRGBColorSpace;
      texture.anisotropy = 8;
      const mesh = sign
        ? new Sprite(new SpriteMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false, fog: false }))
        : new Mesh(new CircleGeometry(1, 48), new MeshBasicMaterial({ map: texture, toneMapped: false, fog: false }));
      mesh.renderOrder = sign ? 60 : 6;
      // the sign turns with the camera and would stick in a wall beside the machine: it is drawn a step nearer, at the same size in the picture
      if (sign)
        mesh.onBeforeRender = (_r, _s, camera) => {
          const k = Math.max(0.5, 1 - NEARER / (camera.position.distanceTo(mesh.position) || 1));
          mesh.matrixWorld.makeScale(mesh.scale.x * k, mesh.scale.y * k, 1).setPosition(camera.position.clone().lerp(mesh.position, k));
        };
      this.group.add(mesh);
      p = { mesh, canvas, texture, sig: "", floorId: "", y: 0 };
      this.plates.set(key, p);
    }
    return p;
  }

  private paint(p: Plate, machines: LaundryMachine[], draw: (g: G) => void): void {
    const sig = JSON.stringify(machines.map((m) => [m.name, m.time, m.now, m.dryer, m.door]));
    if (sig === p.sig) return;
    p.sig = sig;
    draw(p.canvas.getContext("2d")!);
    p.texture.needsUpdate = true;
  }

  /** The plates move with their floor (pulled apart, hidden). */
  step(): boolean {
    for (const p of this.plates.values()) {
      const l = this.lift(p.floorId);
      p.mesh.position.y = l.y + p.y;
      p.mesh.visible = l.visible;
    }
    return false;
  }

  private drop(key: string, p: Plate): void {
    this.group.remove(p.mesh);
    // (all sprites share three's own geometry)
    if (p.mesh instanceof Mesh) p.mesh.geometry.dispose();
    p.mesh.material.dispose();
    p.texture.dispose();
    this.plates.delete(key);
  }

  dispose(): void {
    for (const [key, p] of this.plates) this.drop(key, p);
    this.scene.remove(this.group);
  }
}
