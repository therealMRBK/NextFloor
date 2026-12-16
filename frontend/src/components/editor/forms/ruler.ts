import { html, nothing, type TemplateResult } from "lit";
import { formatLength } from "../../../units.ts";
import { rulerDistance, type RulerMeasurement } from "../ops/ruler.ts";
import type { EditorHost } from "../host.ts";

/** A temporary, single-segment measurement in plan coordinates. */
export function renderRulerForm(host: EditorHost, ruler: RulerMeasurement | null, clear: () => void): TemplateResult {
  const t = host.t;
  const complete = !!ruler?.end;
  return html`<section>
    <h3>${t("tool_ruler")}</h3>
    ${complete ? nothing : html`<p class="nf-note">${ruler ? t("ruler_wait_end") : t("ruler_wait_start")}</p>`}
    ${complete ? html`<p class="nf-h3row"><strong>${t("ruler_length")}</strong><strong>${formatLength(host.hass, rulerDistance(ruler.start, ruler.end!))}</strong></p>` : nothing}
    <p class="nf-note">${t("ruler_hint")}</p>
    <button class="nf-btn" ?disabled=${!ruler} @click=${clear}>${t("ruler_clear")}</button>
  </section>`;
}
