// A colour taken from a photo: the picture opens in a dialog, a tap marks the spot, and the middle colour of that spot is used as it is.

export interface PixelSource {
  data: ArrayLike<number>;
  width: number;
  height: number;
}

/** Half the side of the spot, as a share of the picture's shorter side: big enough to even out grain and small marks. */
const SPOT = 0.03;
/** The longest side the picture is drawn with; more would only cost memory on a phone. */
const MAX_SIDE = 1600;

/** The square of pixels around (x, y) that a tap measures, cut at the edges of the picture. */
export function spotAt(width: number, height: number, x: number, y: number): { x: number; y: number; w: number; h: number } {
  const r = Math.max(2, Math.round(Math.min(width, height) * SPOT));
  const x0 = Math.max(0, Math.min(width - 1, Math.round(x) - r));
  const y0 = Math.max(0, Math.min(height - 1, Math.round(y) - r));
  return { x: x0, y: y0, w: Math.max(1, Math.min(width, Math.round(x) + r) - x0), h: Math.max(1, Math.min(height, Math.round(y) + r) - y0) };
}

/** The median of every channel as "#rrggbb": a scratch, a cable or a glint in the spot does not shift it. */
export function medianColor(px: PixelSource): string {
  const n = px.width * px.height;
  const channel = (c: number) => {
    const count = new Uint32Array(256);
    for (let i = 0; i < n; i++) count[px.data[i * 4 + c]!]!++;
    let seen = 0;
    for (let v = 0; v < 256; v++) if ((seen += count[v]!) * 2 >= n) return v;
    return 255;
  };
  return "#" + [0, 1, 2].map((c) => channel(c).toString(16).padStart(2, "0")).join("");
}

/** Where an arrow key moves the spot to, in small steps or (`far`, with Shift) large ones; null for any other key. */
export function movedSpot(key: string, at: { x: number; y: number }, width: number, height: number, far = false): { x: number; y: number } | null {
  const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[key];
  if (!way) return null;
  const step = Math.max(1, Math.min(width, height) * (far ? 0.1 : 0.01));
  return { x: Math.min(width - 1, Math.max(0, at.x + way[0]! * step)), y: Math.min(height - 1, Math.max(0, at.y + way[1]! * step)) };
}

/**
 * Keeps key presses to an open dialog, before any shortcut of the page hears them; what they do in the dialog itself stays, and
 * `onKeyDown` is told of them, since no listener in the dialog hears them either. Returns the way back.
 */
export function holdKeys(page: Pick<EventTarget, "addEventListener" | "removeEventListener">, onKeyDown?: (e: KeyboardEvent) => void): () => void {
  const hold = (e: Event) => {
    e.stopImmediatePropagation();
    if (e.type === "keydown") onKeyDown?.(e as KeyboardEvent);
  };
  const kinds = ["keydown", "keypress", "keyup"];
  for (const kind of kinds) page.addEventListener(kind, hold, { capture: true });
  return () => {
    for (const kind of kinds) page.removeEventListener(kind, hold, { capture: true });
  };
}

export interface PhotoColorTexts {
  title: string;
  hint: string;
  use: string;
  cancel: string;
  failed: string;
}

function chooseFile(): Promise<File | null> {
  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.style.display = "none";
    const done = (file: File | null) => {
      input.remove();
      resolve(file);
    };
    input.addEventListener("change", () => done(input.files?.[0] ?? null), { once: true });
    input.addEventListener("cancel", () => done(null), { once: true });
    document.body.append(input);
    input.click();
  });
}

function element<K extends keyof HTMLElementTagNameMap>(tag: K, style: string, text = ""): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  el.style.cssText = style;
  el.textContent = text;
  return el;
}

/** Lets somebody choose a photo and tap a spot in it. The photo never leaves the browser. Null when nothing was chosen. */
export async function pickPhotoColor(texts: PhotoColorTexts): Promise<string | null> {
  const file = await chooseFile();
  if (!file) return null;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.src = url;
  const loaded = await img.decode().then(() => true, () => false);
  const scale = loaded ? Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight)) : 1;
  const canvas = element("canvas", "display:block;max-width:100%;max-height:60vh;margin:0 auto;border-radius:8px;cursor:crosshair;touch-action:none");
  canvas.width = loaded ? Math.max(1, Math.round(img.naturalWidth * scale)) : 1;
  canvas.height = loaded ? Math.max(1, Math.round(img.naturalHeight * scale)) : 1;
  // the photo alone, on white where it is see-through: colours are read here, the marker is only drawn on the canvas that is shown.
  // A canvas is sRGB like the 3D view, so the browser converts a photo with a wider colour profile
  const photo = document.createElement("canvas");
  photo.width = canvas.width;
  photo.height = canvas.height;
  const source = photo.getContext("2d", { willReadFrequently: true })!;
  source.fillStyle = "#fff";
  source.fillRect(0, 0, photo.width, photo.height);
  if (loaded) source.drawImage(img, 0, 0, photo.width, photo.height);
  const g = canvas.getContext("2d")!;
  URL.revokeObjectURL(url);

  const dialog = element("dialog", "box-sizing:border-box;width:min(640px,94vw);max-height:92vh;overflow:auto;padding:16px;border:none;border-radius:16px;font:14px/1.4 system-ui,sans-serif;background:var(--card-background-color,#1c1c22);color:var(--primary-text-color,#fff)");
  dialog.setAttribute("aria-label", texts.title);
  const button = (text: string, main: boolean) => {
    const b = element("button", `font:inherit;font-weight:600;padding:10px 16px;border:none;border-radius:10px;cursor:pointer;${main ? "background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff)" : "background:transparent;color:inherit"}`, text);
    b.type = "button";
    return b;
  };
  const swatch = element("span", "flex:1;height:44px;border-radius:10px;border:1px solid rgba(128,128,128,.5)");
  const use = button(texts.use, true);
  const cancel = button(texts.cancel, false);
  const row = element("div", "display:flex;align-items:center;gap:10px;margin-top:12px");
  row.append(swatch, cancel, use);
  dialog.append(element("div", "font-size:17px;font-weight:700", texts.title), element("p", "margin:4px 0 12px", loaded ? texts.hint : texts.failed), ...(loaded ? [canvas] : []), row);
  if (!loaded) use.hidden = swatch.hidden = true;

  // by keyboard: the picture takes the focus and the arrow keys move the spot
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "application");
  let color: string | null = null;
  let spot = { x: 0, y: 0 };
  const measure = (x: number, y: number) => {
    spot = { x, y };
    const s = spotAt(photo.width, photo.height, x, y);
    color = medianColor(source.getImageData(s.x, s.y, s.w, s.h));
    g.drawImage(photo, 0, 0);
    swatch.style.background = color;
    canvas.setAttribute("aria-label", `${texts.hint} ${color}`);
    const line = Math.max(2, canvas.width / 300);
    for (const [grow, ink] of [[line, "#000"], [0, "#fff"]] as const) {
      g.lineWidth = line;
      g.strokeStyle = ink;
      g.strokeRect(s.x - grow, s.y - grow, s.w + 2 * grow, s.h + 2 * grow);
    }
  };
  const at = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    measure(((e.clientX - r.left) / r.width) * canvas.width, ((e.clientY - r.top) / r.height) * canvas.height);
  };
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    at(e);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (canvas.hasPointerCapture(e.pointerId)) at(e);
  });
  if (loaded) measure(canvas.width / 2, canvas.height / 2);

  const release = holdKeys(window, (e) => {
    if (document.activeElement !== canvas || e.ctrlKey || e.altKey || e.metaKey) return;
    const next = movedSpot(e.key, spot, canvas.width, canvas.height, e.shiftKey);
    if (!next) return;
    e.preventDefault(); // the dialog does not scroll meanwhile
    measure(next.x, next.y);
  });
  document.body.append(dialog);
  dialog.showModal();
  return new Promise((resolve) => {
    let result: string | null = null;
    use.addEventListener("click", () => {
      result = color;
      dialog.close();
    });
    cancel.addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => {
      release();
      dialog.remove();
      resolve(result);
    });
  });
}
