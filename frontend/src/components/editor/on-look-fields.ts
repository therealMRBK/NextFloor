// "While on": the colour and animation an item or a device shows while it is on, and how a piece of furniture shows it.

import { html, type TemplateResult } from "lit";
import { colorField, selectField } from "./fields.ts";
import type { EditorHost } from "./host.ts";

export interface OnLook {
  on_color?: string | null;
  on_effect?: string | null;
}

/** Colour and animation while on; `fallback` is the colour shown while none of its own is set. */
export function onLookFields(host: EditorHost, item: OnLook, fallback: string, set: (patch: OnLook) => void): TemplateResult {
  const t = host.t;
  const effects: [string, string][] = [
    ["", t("furn_on_effect_none")],
    ["pulse", t("furn_on_effect_pulse")],
    ["flicker", t("furn_on_effect_flicker")],
    ["rainbow", t("furn_on_effect_rainbow")],
  ];
  return html`${colorField(host, t("furn_on_color"), item.on_color ?? null, fallback, (v) => set({ on_color: v }))}
    ${selectField(host, t("furn_on_effect"), item.on_effect ?? "", effects, (v) => set({ on_effect: v || null }))}`;
}

/** How a piece of furniture shows that it is on: tinted as a whole (the default) or a glowing plate on its top. */
export function onStyleField(host: EditorHost, style: "model" | "top" | null | undefined, set: (style: "top" | null) => void): TemplateResult {
  const t = host.t;
  const styles: ["model" | "top", string][] = [
    ["model", t("furn_on_style_model")],
    ["top", t("furn_on_style_top")],
  ];
  return selectField(host, t("furn_on_style"), style === "top" ? "top" : "model", styles, (v) => set(v === "top" ? "top" : null), { title: t("furn_on_style_hint") });
}
