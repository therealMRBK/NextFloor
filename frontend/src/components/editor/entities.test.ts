import assert from "node:assert/strict";
import { test } from "node:test";
import { isPresenceSource, serviceOptions } from "./entities.ts";
import type { HomeAssistant } from "../../types.ts";

test("serviceOptions lists services from hass.services with friendly names and falls back when offline", () => {
  const fallback = serviceOptions(undefined);
  assert.ok(fallback.some((o) => o.id === "light.toggle"));

  const hass = {
    services: {
      light: {
        toggle: { name: "Toggle" },
        turn_on: { name: "Turn on" },
      },
      script: {
        evening: {},
      },
    },
  } as unknown as HomeAssistant;

  const opts = serviceOptions(hass, "custom.action");
  assert.deepEqual(
    opts.map((o) => o.id),
    ["custom.action", "light.toggle", "light.turn_on", "script.evening"],
  );
  assert.equal(opts.find((o) => o.id === "light.toggle")?.label, "light.toggle · Toggle");
});

test("the extra presence picker offers switches alongside helpers and trackers (#242)", () => {
  for (const id of ["input_boolean.guest", "binary_sensor.motion", "switch.dining_room", "device_tracker.phone"]) {
    assert.equal(isPresenceSource(id), true, id);
  }
  for (const id of ["person.ann", "sensor.office", "switchbot.light", "light.tv"]) {
    assert.equal(isPresenceSource(id), false, id);
  }
});
