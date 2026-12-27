import assert from "node:assert/strict";
import { test } from "node:test";
import { GeoBuffer } from "./geo.ts";
import { pushLampModel } from "./viewer3d.ts";

const fan = { lamp: "fan" as const, x: 2, z: 3, rotation: 0, size: [0.55, 0.55, 0.25] as [number, number, number] };
const mount = 1.6;

function draw(extra = {}) {
  const buf = new GeoBuffer();
  pushLampModel(buf, { ...fan, ...extra }, mount, 0xffffff);
  return buf;
}

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-8, `${a} vs ${b}`);

test("a native fan tilts around the mount, including moving blades at every phase (#398)", () => {
  for (const phase of [0, 17, 40]) {
    const flat = draw({ phase });
    const tilted = draw({ phase, tiltX: 90 });
    assert.equal(tilted.count, flat.count);
    assert.deepEqual(tilted.c, flat.c, "tilting changes positions only");
    for (let i = 0; i < flat.p.length; i += 3) {
      const [x, y, z] = flat.p.slice(i, i + 3);
      near(tilted.p[i], x);
      near(tilted.p[i + 1], mount - (z - fan.z));
      near(tilted.p[i + 2], fan.z + y - mount);
    }
  }
  assert.notDeepEqual(draw({ phase: 0, tiltX: 90 }).p, draw({ phase: 17, tiltX: 90 }).p, "the tilted blades still move");
  assert.deepEqual(draw({ tiltX: 0, tiltZ: 0 }).p, draw().p, "flat fans keep their exact previous shape");
});

test("a native fan tilt follows the furniture axes after its rotation", () => {
  for (const [flat, turned] of [[draw({ rotation: 90 }), draw({ rotation: 90, tiltX: 90 })], [draw(), draw({ tiltZ: 90 })]]) {
    for (let i = 0; i < flat.p.length; i += 3) {
      const [x, y, z] = flat.p.slice(i, i + 3);
      near(turned.p[i], fan.x - (y - mount));
      near(turned.p[i + 1], mount + x - fan.x);
      near(turned.p[i + 2], z);
    }
  }
});
