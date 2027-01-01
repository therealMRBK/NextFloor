/**
 * A room's temperature and humidity on a card at one of its walls. The card is an object of the room: furniture and walls cover it, and
 * it never lies over another room. When the view turns so that its wall can no longer be read, it moves to another free wall.
 */
import { CanvasTexture, Group, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, type Scene } from "three";
import type { FloorLift } from "./live-energy.ts";
import { pickSpot, spotScore, type Obstacles, type WallSpot } from "./wall-spots.ts";
import { DROP, drop } from "./water-drop.ts";

export interface RoomClimate {
  /** The room's name above the values ("": none). */
  name: string;
  temperature: string;
  humidity: string;
}

/** Width and height in metres, large enough to read when the whole floor is in view. */
export const CARD: [number, number] = [0.8, 0.75];
const PX = 512 / CARD[0];
/** A change of the wall fades out and in again, this long each (ms). */
const FADE = 180;

export interface CardFloor {
  id: string;
  spots: Map<string, WallSpot[]>;
  things: Obstacles;
  /** Bits of the fold buckets that stand whole, and of those that are glass (see fold.ts). */
  standing: number;
  glass: number;
}

interface Card {
  mesh: Mesh<PlaneGeometry, MeshBasicMaterial>;
  canvas: HTMLCanvasElement;
  texture: CanvasTexture;
  sig: string;
  /** Its place in the room's list, and the one it is moving to. */
  at: number;
  next: number;
}

function draw(g: CanvasRenderingContext2D, value: RoomClimate): void {
  const { width: W, height: H } = g.canvas;
  const font = (px: number) => `700 ${px}px Figtree, Roboto, sans-serif`;
  const rows = [
    { text: value.name, px: 66, color: "#dfe5ea", lead: 0 },
    { text: value.temperature, px: 200, color: "#ffffff", lead: 0 },
    { text: value.humidity, px: 112, color: "#9fd4ff", lead: DROP },
  ].filter((r) => r.text);
  // as large as the card allows; a long name gets smaller by itself instead of shrinking the numbers
  const wide = (r: { text: string; px: number; lead: number }) => ((g.font = font(r.px)), g.measureText(r.text).width + r.lead * r.px);
  // without a name the two numbers stay as large as on a card with one
  const k = Math.min((H * (value.name ? 1 : 0.87) - 40) / rows.reduce((sum, r) => sum + r.px, 0), ...rows.filter((r) => r.text !== value.name).map((r) => (W - 60) / wide(r)));
  for (const r of rows) r.px = Math.floor(Math.min(r.px * k, (r.px * (W - 60)) / wide(r)));
  // the card is no larger than what stands on it
  const high = rows.reduce((sum, r) => sum + r.px, 0);
  const [w, h] = [Math.max(...rows.map(wide)) + 60, high + 40];
  g.clearRect(0, 0, W, H);
  g.fillStyle = "rgba(18,22,28,0.82)";
  g.beginPath();
  g.roundRect((W - w) / 2 + 2, (H - h) / 2 + 2, w - 4, h - 4, 48);
  g.fill();
  let y = (H - high) / 2;
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (const { text, px, color, lead } of rows) {
    g.font = font(px);
    g.fillStyle = color;
    if (lead) drop(g, (W - wide({ text, px, lead })) / 2, y + px / 2, px);
    g.fillText(text, (W + lead * px) / 2, y + px / 2);
    y += px;
  }
}

export class ClimateLayer {
  readonly group = new Group();
  private readonly scene: Scene;
  private readonly lift: FloorLift;
  private cards = new Map<string, Card>();
  private last = 0;

  constructor(scene: Scene, lift: FloorLift) {
    this.scene = scene;
    this.lift = lift;
    this.group.name = "live-climate";
    scene.add(this.group);
  }

  set(values: ReadonlyMap<string, RoomClimate>): void {
    for (const [id, card] of this.cards) if (!values.has(id)) this.drop(id, card);
    for (const [id, value] of values) {
      let card = this.cards.get(id);
      if (!card) {
        const canvas = document.createElement("canvas");
        [canvas.width, canvas.height] = CARD.map((m) => Math.round(m * PX));
        const texture = new CanvasTexture(canvas);
        texture.colorSpace = SRGBColorSpace;
        texture.anisotropy = 8;
        const mesh = new Mesh(new PlaneGeometry(...CARD), new MeshBasicMaterial({ map: texture, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false }));
        mesh.renderOrder = 60;
        card = { mesh, canvas, texture, sig: "", at: -1, next: -1 };
        this.group.add(mesh);
        this.cards.set(id, card);
      }
      const sig = JSON.stringify(value);
      if (sig === card.sig) continue;
      card.sig = sig;
      draw(card.canvas.getContext("2d")!, value);
      card.texture.needsUpdate = true;
    }
  }

  /** `floors`: those whose rooms may show cards now; `only`: the opened room; `inView`: a wall in the picture goes before one outside it. True while a card fades. */
  step(now: number, eye: { x: number; y: number; z: number }, inView: (x: number, y: number, z: number) => boolean, floors: readonly CardFloor[], only: string | null): boolean {
    const share = Math.min(1, (now - this.last) / FADE);
    this.last = now;
    let moving = false;
    for (const [id, card] of this.cards) {
      const floor = floors.find((f) => f.spots.has(id));
      const spots = floor && (only === null || only === id) ? floor.spots.get(id)! : [];
      const y = floor ? this.lift(floor.id).y : 0;
      card.next = pickSpot(spots.map((s) => spotScore(s, [eye.x, eye.y - y, eye.z], floor!.things, floor!.standing, floor!.glass, ...CARD) * (inView(s.x, y + s.y, s.z) ? 1 : 0.2)), card.at);
      const m = card.mesh.material;
      const fading = card.next !== card.at && card.at >= 0 && !!spots[card.at] && m.opacity > 0;
      if (!fading) card.at = card.next;
      const to = fading || card.at < 0 ? 0 : 1;
      if (m.opacity !== to) {
        m.opacity = to ? Math.min(1, m.opacity + share) : Math.max(0, m.opacity - share);
        moving = true;
      }
      const spot = spots[card.at];
      card.mesh.visible = !!spot && m.opacity > 0;
      if (!spot) {
        m.opacity = 0;
        continue;
      }
      card.mesh.position.set(spot.x, y + spot.y, spot.z);
      card.mesh.rotation.set(0, Math.atan2(spot.normal[0], spot.normal[1]), 0);
      card.mesh.scale.setScalar(spot.scale);
    }
    return moving;
  }

  /** Whether the room has a card at all. */
  has(id: string): boolean {
    return this.cards.has(id);
  }

  /** Whether the room's card can be seen now: it names the room, so no label has to. */
  shows(id: string): boolean {
    return !!this.cards.get(id)?.mesh.visible;
  }

  private drop(id: string, card: Card): void {
    this.group.remove(card.mesh);
    card.mesh.geometry.dispose();
    card.mesh.material.dispose();
    card.texture.dispose();
    this.cards.delete(id);
  }

  dispose(): void {
    for (const [id, card] of this.cards) this.drop(id, card);
    this.scene.remove(this.group);
  }
}
