import { css } from "lit";

/** The panel's own styles: header, floor and room bar, the stage with its overlay and room panel, the furnish bar, and the phone layout. */
export const panelStyles = css`
  .nf-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    margin-left: 6px;
    border-radius: 50%;
    background: #ffb547;
    box-shadow: 0 0 8px #ffb547;
    vertical-align: middle;
  }
  :host {
    display: block;
    /* HA gives the custom panel's parent no explicit height, so 100% collapses. */
    /* minus the strip Home Assistant keeps free above the panel for the status bar; the strip it keeps free below
       (home indicator) the panel fills itself, so no empty bar is left under the 3D view (#175) */
    height: calc(100vh - var(--nf-host-pad, 0px));
    height: calc(100dvh - var(--nf-host-pad, 0px));
    margin-bottom: calc(-1 * var(--nf-host-bottom, 0px));
    background: var(--nf-bg);
  }
  .nf-app {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
  }
  .nf-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 6px 14px 6px 4px;
    min-height: 56px;
    border-bottom: var(--app-header-border-bottom, 1px solid var(--nf-line));
    background: var(--app-header-background-color, var(--nf-chrome-solid));
    color: var(--app-header-text-color, var(--nf-text));
    flex-wrap: wrap;
    /* above the room bar, so a menu opened from the header (the screen's announcements) is not covered */
    position: relative;
    z-index: 30;
  }
  ha-menu-button {
    color: var(--app-header-text-color, var(--nf-text));
  }
  h1 {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 400;
    font-size: 20px;
    margin: 0 4px 0 8px;
    white-space: nowrap;
  }
  .nf-mark {
    width: 26px;
    height: 28px;
    color: var(--nf-accent);
  }
  .nf-notices {
    display: grid;
    gap: 6px;
    padding: 8px 14px 0;
  }
  .nf-notice {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    padding: 9px 12px;
    border-radius: 10px;
    border: 1px solid var(--nf-line);
    background: var(--nf-chrome-solid);
    font-size: 14px;
  }
  .nf-notice span {
    flex: 1;
    min-width: 200px;
  }
  .nf-notice-warn {
    border-color: color-mix(in srgb, var(--nf-warm) 60%, transparent);
    color: var(--nf-warm);
  }
  .nf-notice-error {
    border-color: color-mix(in srgb, var(--nf-danger) 60%, transparent);
    color: var(--nf-danger);
    word-break: break-word;
  }
  .nf-chip-on {
    background: var(--nf-accent);
    color: var(--nf-accent-text);
  }
  .nf-furnish-bar {
    position: absolute;
    left: 50%;
    bottom: 16px;
    transform: translateX(-50%);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px;
    max-width: calc(100% - 24px);
    padding: 8px 10px 8px 16px;
    border-radius: 999px;
    background: var(--nf-chrome);
    box-shadow: var(--nf-shadow);
    font-size: 14px;
  }
  .nf-size-select {
    font: inherit;
    color: var(--nf-text);
    background: var(--nf-chrome-solid);
    border: 1px solid var(--nf-line);
    border-radius: 999px;
    padding: 4px 10px;
  }
  .nf-size {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    color: var(--nf-muted);
  }
  .nf-size input {
    width: 58px;
    padding: 5px 6px;
    border: 1px solid rgba(127, 127, 127, 0.35);
    border-radius: 8px;
    background: transparent;
    color: inherit;
    font: inherit;
    font-size: 13px;
  }
  .nf-danger-chip {
    color: var(--nf-danger);
  }
  .nf-grow {
    flex: 1;
  }
  .nf-save {
    font-size: 13px;
    color: var(--nf-muted);
  }
  .nf-view-opts {
    display: contents;
  }
  .nf-opts-btn {
    display: none;
  }
  /* Phones and short landscape screens keep the view options behind the gear. */
  @media (max-width: 700px), (max-width: 1000px) and (max-height: 600px) {
    .nf-header {
      min-height: 48px;
      gap: 4px;
      padding: 4px 8px;
    }
    .nf-opts-btn {
      display: grid;
      place-items: center;
      order: 3;
      width: 36px;
      height: 36px;
      border: 1px solid var(--nf-line);
      border-radius: 10px;
      background: transparent;
      color: var(--nf-text);
      font-size: 17px;
      cursor: pointer;
    }
    .nf-opts-btn[aria-expanded="true"] {
      color: var(--nf-accent);
      border-color: var(--nf-accent);
    }
    .nf-view-opts {
      display: none;
    }
    .nf-view-opts.nf-opts-open {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      order: 5;
      width: 100%;
    }
    .nf-version {
      order: 4;
    }
    .nf-header .nf-grow {
      display: none;
    }
  }
  /* The four mode tabs remain direct targets on a phone, alongside the gear and version. */
  @media (max-width: 700px) {
    .nf-header h1 {
      margin: 0;
    }
    .nf-brand-name,
    .nf-header [role="tab"] > span {
      display: none;
    }
    .nf-header [role="tablist"] {
      padding: 3px;
      gap: 2px;
    }
    .nf-header [role="tab"] {
      min-width: 36px;
      padding: 4px;
      font-size: 15px;
    }
    .nf-header [role="tab"]::before {
      content: attr(data-short);
    }
  }
  /* the installed version, at the far right of the header */
  .nf-version {
    margin-left: auto;
    font-size: 12px;
    color: var(--nf-muted);
    white-space: nowrap;
    opacity: 0.8;
  }
  .nf-save-error {
    color: var(--nf-danger);
  }
  .nf-body {
    flex: 1;
    min-height: 0;
  }
  /* the colour well beside the look: a small round swatch, the reset arrow next to it */
  .nf-accent-pick {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 0 4px;
  }
  .nf-clock-pick {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 0 4px 0 10px;
    font-size: 14px;
  }
  .nf-clock-pick select {
    border: 0;
    background: none;
    color: var(--nf-text);
    font: inherit;
    font-size: 13px;
    padding: 6px 2px;
    cursor: pointer;
  }
  .nf-clock-pick option {
    color: #111;
  }
  .nf-glass-pick {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 0 10px;
    font-size: 13px;
  }
  .nf-glass-pick input {
    width: 80px;
    accent-color: var(--nf-accent);
  }
  .nf-screen-pick {
    position: relative;
    display: inline-flex;
    align-items: center;
  }
  .nf-screen-pick > summary {
    list-style: none;
    cursor: pointer;
    padding: 6px 10px;
    font-size: 14px;
  }
  .nf-screen-pick > summary::-webkit-details-marker {
    display: none;
  }
  .nf-screen-menu {
    position: absolute;
    top: calc(100% + 6px);
    right: 0;
    z-index: 20;
    display: grid;
    gap: 10px;
    width: 260px;
    padding: 12px;
    border: 1px solid var(--nf-line);
    border-radius: 14px;
    background: var(--nf-chrome-solid);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
  }
  .nf-screen-menu .nf-check {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: var(--nf-text);
  }
  .nf-screen-hint {
    margin: 0;
    font-size: 12px;
    color: var(--nf-muted);
  }
  .nf-accent-pick input[type="color"] {
    width: 22px;
    height: 22px;
    padding: 0;
    border: 1px solid var(--nf-line);
    border-radius: 50%;
    background: none;
    cursor: pointer;
  }
  .nf-accent-pick input[type="color"]::-webkit-color-swatch-wrapper {
    padding: 2px;
  }
  .nf-accent-pick input[type="color"]::-webkit-color-swatch {
    border: none;
    border-radius: 50%;
  }
  .nf-accent-reset {
    border: none;
    background: none;
    color: var(--nf-muted);
    cursor: pointer;
    font-size: 14px;
    padding: 0 2px;
  }
  .nf-nav {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px 14px;
    overflow-x: auto;
    scrollbar-width: none;
    flex: none;
  }
  /* a desktop shows a thin scrollbar while the pointer rests on the bar */
  @media (hover: hover) and (pointer: fine) {
    .nf-nav:hover {
      scrollbar-width: thin;
    }
  }
  /* wrapped: several lines, at most about three before the bar itself scrolls */
  .nf-nav-wrap {
    flex-wrap: wrap;
    overflow-x: visible;
    overflow-y: auto;
    max-height: 132px;
  }
  .nf-nav-floor {
    flex: none;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--nf-muted);
    margin-left: 6px;
  }
  .nf-nav-toggle {
    flex: none;
    margin-left: auto;
    position: sticky;
    right: 0;
    min-width: 34px;
    padding-left: 8px;
    padding-right: 8px;
  }
  .nf-nav .nf-chip {
    box-shadow: none;
    border: 1px solid var(--nf-line);
  }
  .nf-sep {
    flex: none;
    width: 1px;
    margin: 4px 4px;
    background: var(--nf-line);
  }
  .nf-stage-wrap {
    position: relative;
    flex: 1;
    min-height: 0;
    display: flex;
    container-type: size;
    container-name: nf;
  }
  .nf-stage-wrap nf-view3d {
    flex: 1;
  }
  .nf-room-panel {
    position: absolute;
    top: 58px;
    right: 14px;
    bottom: 14px;
    width: min(360px, calc(100% - 28px));
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    pointer-events: none;
  }
  /* folded, the panel is only its title bar: on a wide stage it drops to the bottom edge, above the switches, instead of hanging in the picture */
  .nf-room-panel[folded] {
    justify-content: flex-end;
    bottom: 62px;
  }
  .nf-clean .nf-room-panel[folded] {
    bottom: 14px;
  }
  /* the switches sit at the bottom (as in the card), where they never meet the energy values or warnings */
  /* plus the system's bottom bar or home indicator: the companion apps draw the page under it (#175) */
  nf-view3d {
    --nf-bottom-inset: calc(52px + var(--nf-safe-bottom, env(safe-area-inset-bottom, 0px)));
  }
  .nf-clean nf-view3d {
    --nf-bottom-inset: var(--nf-safe-bottom, env(safe-area-inset-bottom, 0px));
  }
  .nf-furnish-bar {
    bottom: 68px;
  }
  /* small landscape tablets: the room panel gets a little more of the width, its rows stay easy to hit */
  @container nf ((min-width: 701px) and (max-width: 1180px)) {
    .nf-room-panel {
      width: min(420px, 44%);
    }
  }
  /* phones and portrait tablets: panel as a sheet at the bottom, the switches step aside */
  @container nf ((max-width: 700px) or ((orientation: portrait) and (max-width: 1000px))) {
    .nf-room-panel {
      top: auto;
      left: 8px;
      right: 8px;
      bottom: 8px;
      width: auto;
      height: 55%;
      justify-content: flex-end;
    }
    .nf-room-open .nf-overlay {
      display: none;
    }
  }
  .nf-overlay {
    position: absolute;
    right: 12px;
    bottom: 12px;
    /* room for the search button and the row beside it (eye, lock, walk, time travel) */
    left: 236px;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
    align-items: center;
    pointer-events: none;
  }
  .nf-overlay > * {
    pointer-events: auto;
  }
  /* The open menu and its dismiss surface sit above floating viewer controls. */
  .nf-switches-open {
    z-index: 8;
  }
  /* phones: the bar only holds the switches button and "back", so it can span the bottom; the buttons of the view sit above it */
  @container nf (max-width: 700px) {
    .nf-overlay {
      left: 12px;
    }
    .nf-switches {
      left: 0;
      width: auto;
    }
  }
  /* On narrow panels, camera bookmarks belong immediately above the star and search. */
  @container nf (max-width: 700px) {
    .nf-app:not(.nf-clean) nf-view3d {
      --nf-camera-views-left: 12px;
      --nf-camera-views-bottom: calc(102px + var(--nf-bottom-inset, 0px));
      --nf-camera-views-width: calc(100% - 24px);
    }
  }
  @container nf (min-width: 701px) and (max-width: 900px) {
    .nf-compact-footer nf-view3d {
      --nf-camera-views-bottom: calc(14px + var(--nf-bottom-inset, 0px));
      --nf-camera-views-width: min(360px, calc(100% - 432px));
    }
  }
  /* A single scrollable row below the viewer controls leaves search and favourites reachable. */
  @container nf (width > 900px) {
    .nf-app:not(.nf-clean) nf-view3d {
      --nf-camera-views-left: 12px;
      --nf-camera-views-bottom: 14px;
      --nf-camera-views-width: calc(100% - 360px);
      --nf-camera-views-wrap: nowrap;
      --nf-camera-views-overflow: auto;
    }
  }
  /* Where the stage has room for both sets of controls, share the viewer's bottom row. */
  @container nf (min-width: 380px) and (max-width: 900px) {
    .nf-compact-footer nf-view3d {
      --nf-bottom-inset: var(--nf-safe-bottom, env(safe-area-inset-bottom, 0px));
      --nf-find-extra-inset: 52px;
    }
    .nf-compact-footer .nf-overlay {
      left: 236px;
      bottom: calc(12px + var(--nf-safe-bottom, env(safe-area-inset-bottom, 0px)));
      flex-wrap: nowrap;
      gap: 6px;
    }
    .nf-compact-footer .nf-switches-toggle {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .nf-compact-footer .nf-overlay-back {
      flex: 0 0 36px;
      padding: 4px;
    }
    .nf-compact-footer .nf-overlay-back::before {
      content: "←";
    }
    .nf-compact-footer .nf-overlay-back > span {
      display: none;
    }
    .nf-compact-footer .nf-switches {
      left: auto;
      width: min(520px, calc(100cqw - 24px));
      max-height: min(60vh, 420px, max(64px, calc(100cqh - 70px)));
      box-sizing: border-box;
    }
  }
  /* the switches: a menu that opens upwards from the bar, over the stage, closed by a tap beside it or Escape */
  .nf-switches-veil {
    position: fixed;
    inset: 0;
    z-index: 4;
  }
  .nf-switches {
    position: absolute;
    right: 0;
    bottom: calc(100% + 8px);
    z-index: 5;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    width: min(520px, calc(100cqw - 24px));
    max-height: min(60vh, 420px);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 12px;
    border: 1px solid var(--nf-line);
    border-radius: 14px;
    background: var(--nf-chrome-solid);
    box-shadow: var(--nf-shadow);
  }
  .nf-switches .nf-seg {
    flex-wrap: wrap;
  }
  .nf-switches .nf-chip {
    box-shadow: none;
  }
  .nf-caret {
    font-size: 0.75em;
    opacity: 0.7;
  }
  .nf-view-opts .nf-quality {
    box-sizing: border-box;
    max-width: 100%;
    flex-wrap: wrap;
  }
  .nf-quality button {
    padding: 5px 11px;
    min-height: 30px;
    font-size: 13px;
  }
  .nf-message,
  .nf-empty {
    padding: 32px 20px;
    color: var(--nf-muted);
    text-align: center;
  }
  .nf-empty {
    display: grid;
    justify-items: center;
    gap: 12px;
    margin: auto;
  }
  .nf-opts-btn,
  .nf-accent-reset {
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  .nf-opts-btn:active,
  .nf-accent-reset:active {
    transform: scale(0.96);
  }
  @media (prefers-reduced-motion: reduce) {
    .nf-opts-btn:active,
    .nf-accent-reset:active {
      transform: none;
    }
  }
`;
