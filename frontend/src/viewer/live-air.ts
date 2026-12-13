/** Faint streaks of moving air at vents (live/air.ts): a few short lines that travel along the air's way and fade at both ends. */
import { AdditiveBlending, BufferAttribute, BufferGeometry, Group, LineBasicMaterial, LineSegments, type Scene } from "three";
import type { AirSpot } from "../live/air.ts";
import type { FloorLift } from "./live-energy.ts";

const STREAKS = 14;
const STREAKS_LOW = 6;
const REACH = 1.6;
const TAIL = 0.14;

interface SpotView {
  spot: AirSpot;
  lines: LineSegments;
}

export class AirLayer {
  readonly group = new Group();
  private readonly scene: Scene;
  private readonly lift: FloorLift;
  private spots = new Map<string, SpotView>();
  private count = STREAKS;

  constructor(scene: Scene, lift: FloorLift) {
    this.scene = scene;
    this.lift = lift;
    this.group.name = "live-air";
    scene.add(this.group);
  }

  set(spots: AirSpot[], low: boolean): void {
    const count = low ? STREAKS_LOW : STREAKS;
    const keep = new Set(spots.map((s) => s.id));
    for (const [id, v] of this.spots) {
      if (keep.has(id) && count === this.count) continue;
      this.group.remove(v.lines);
      v.lines.geometry.dispose();
      (v.lines.material as LineBasicMaterial).dispose();
      this.spots.delete(id);
    }
    this.count = count;
    for (const spot of spots) {
      const v = this.spots.get(spot.id);
      if (v) {
        v.spot = spot;
        continue;
      }
      const g = new BufferGeometry();
      g.setAttribute("position", new BufferAttribute(new Float32Array(count * 6), 3));
      g.setAttribute("color", new BufferAttribute(new Float32Array(count * 6), 3));
      const lines = new LineSegments(g, new LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending }));
      lines.frustumCulled = false;
      this.group.add(lines);
      this.spots.set(spot.id, { spot, lines });
    }
  }

  step(now: number): boolean {
    const t = now / 1000;
    let moving = false;
    for (const { spot: s, lines } of this.spots.values()) {
      const l = this.lift(s.floorId);
      lines.visible = l.visible;
      if (!l.visible) continue;
      moving = true;
      const pos = lines.geometry.getAttribute("position") as BufferAttribute;
      const col = lines.geometry.getAttribute("color") as BufferAttribute;
      const len = REACH * (0.5 + 0.5 * s.level);
      const [dx, dy, dz] = s.dir;
      const n = Math.hypot(dx, dy, dz) || 1;
      const [ux, uy, uz] = [dx / n, dy / n, dz / n];
      // the vent's own x axis, in the plan
      const rad = (s.rotation * Math.PI) / 180;
      const [wx, wz] = [Math.cos(rad), Math.sin(rad)];
      for (let i = 0; i < this.count; i++) {
        // a fixed lateral spot per streak, each one a different beat apart
        const side = (((i * 0.618) % 1) - 0.5) * Math.min(s.width, 1.2) * 0.8;
        const k = (t * (0.35 + 0.4 * s.level) + i / this.count) % 1;
        const head = (s.inward ? k - 1 : k) * len;
        const fade = Math.sin(Math.PI * k) * (0.25 + 0.5 * s.level);
        const bx = s.x + wx * side, by = l.y + s.y, bz = s.z + wz * side;
        pos.setXYZ(i * 2, bx + ux * head, by + uy * head, bz + uz * head);
        pos.setXYZ(i * 2 + 1, bx + ux * (head - TAIL), by + uy * (head - TAIL), bz + uz * (head - TAIL));
        // additive: the tail end is dark, so the streak fades along its length too
        col.setXYZ(i * 2, (s.color[0] / 255) * fade, (s.color[1] / 255) * fade, (s.color[2] / 255) * fade);
        col.setXYZ(i * 2 + 1, 0, 0, 0);
      }
      pos.needsUpdate = true;
      col.needsUpdate = true;
    }
    return moving;
  }

  dispose(): void {
    this.set([], false);
    this.scene.remove(this.group);
  }
}
