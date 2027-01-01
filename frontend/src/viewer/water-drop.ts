/** The water drop before a humidity, drawn on a canvas. */

/** The room a water drop takes before the humidity, in parts of the text's size. */
export const DROP = 0.56;

/** A water drop with its left edge at x, standing around the text's middle line y. */
export function drop(g: CanvasRenderingContext2D, x: number, y: number, px: number): void {
  const r = px * 0.2;
  const [cx, cy] = [x + r, y + px * 0.11];
  g.beginPath();
  g.arc(cx, cy, r, -0.35, Math.PI + 0.35);
  g.quadraticCurveTo(cx - r * 0.75, cy - r * 1.1, cx, cy - r * 2.5);
  g.quadraticCurveTo(cx + r * 0.75, cy - r * 1.1, cx + r * 0.94, cy - r * 0.35);
  g.fill();
}
