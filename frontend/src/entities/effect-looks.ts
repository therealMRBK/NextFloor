// How a light looks while it plays an effect, read from the effect's name. Many lights report only that name and keep the colour from
// before the effect, so their reported colour is no guide.

import type { HassEntity } from "../types.ts";
import type { Rgb } from "./kinds.ts";

/** Plain warm white, for an effect whose name says nothing about its colours. */
export const EFFECT_WHITE: Rgb = [1, 0.78, 0.5];

/** Matches whole words only ("red", not "Credo"). English and German. */
const words = (list: string) => new RegExp(`(?<!\\p{L})(?:${list})(?!\\p{L})`, "u");

const MANY = words("rainbow|regenbogen|colou?r ?(?:loop|cycle|wheel)|spectrum|prism|disco|party|colou?rful|bunt|fireworks?|feuerwerk|random|true colou?rs|pastel colou?rs");
const FIRE = words("(?:camp|bon|log )?fire|fire ?place|flames?|candles?|candle ?light|embers?|coals|hearth|torch|feuer|lagerfeuer|kamin|kaminfeuer|flammen?|volcano|vulkan|kindle|wick|kerzen?|kerzenlicht|kerzenschein");
const STORM = words("lightning|thunder(?:storm)?|blitze?|gewitter");
const PULSE = words("puls(?:e|ing|ieren)|breath(?:e|ing)?|atmen|heart ?beat|blink(?:en)?|strobe|stroboskop|flash|alert");
/** An effect that is none, or only holds the colour that is set. */
const STEADY = words("off|none|no effect|effect stop|stop|solid|static|steady|normal|aus|kein(?:er)?|statisch");

const COLORS: [RegExp, Rgb][] = [
  [FIRE, [1, 0.44, 0.1]],
  [STORM, [0.75, 0.85, 1]],
  [words("red|rot|christmas|xmas|weihnachten|lava|santa claus|candy cane"), [1, 0.1, 0.08]],
  [words("orange|amber|bernstein|sunset|sunrise|sonnenuntergang|sonnenaufgang|dawn|dusk|autumn|fall|herbst|desert|halloween|pumpkins?|thanksgiving"), [1, 0.5, 0.15]],
  [words("yellow|gelb|gold|golden|honey|sun|sunny|sunshine|sunflower|firefly|fireflies"), [1, 0.78, 0.2]],
  [words("green|grün|forest|wald|jungle|dschungel|meadow|grass|aurora|northern lights|polarlicht|grinch"), [0.15, 0.9, 0.3]],
  [words("cyan|teal|turquoise|türkis"), [0.1, 0.85, 0.95]],
  [words("blue|blau|ocean|ozean|sea|seawave|undersea|meer|underwater|water|waterfall|rain|regen|waves?|lake|river|deep dive|sky"), [0.12, 0.4, 1]],
  [words("purple|violets?|lavender|lila|violett"), [0.6, 0.25, 1]],
  [words("pink|rosa|magenta|rose|romance|romantic|romantik|valentine(?:'s day)?|love|cherry|blossoms?"), [1, 0.35, 0.65]],
  [words("cool white|cold white|kaltweiß|daylight|tageslicht|moonlight|mondlicht|snow|snowy|snowing|snowfall|schnee|winter|ice|eis|glacier|frost"), [0.85, 0.92, 1]],
  [words("warm|warm white|warmweiß|white|weiß|cozy|relax|dinner"), EFFECT_WHITE],
];

/** "Blue-Red", "effect_colorloop" and "MyFire" as plain lower-case words. */
const plain = (effect: unknown): string =>
  typeof effect === "string" ? effect.replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2").replace(/[\s_\-:()]+/g, " ").trim().toLowerCase() : "";

/** The name of the effect a lit light plays, or null: then the colour or white tone it reports is what it shows. */
export function playingEffect(st: HassEntity): string | null {
  const { effect } = st.attributes;
  const name = plain(effect);
  return st.state === "on" && name && !STEADY.test(name) ? (effect as string) : null;
}

/**
 * The colour (channels 0..1) an effect gives a light, or null when the light's own colour stands: without an effect, and with one that
 * only moves the colour that is set (a pulse). With several colours in its name, the first counts.
 */
export function effectColor(effect: unknown): Rgb | null {
  const name = plain(effect);
  if (!name || STEADY.test(name)) return null;
  let first = Infinity;
  let color: Rgb | null = null;
  for (const [pattern, rgb] of COLORS) {
    const at = name.search(pattern);
    if (at >= 0 && at < first) [first, color] = [at, rgb];
  }
  return color ?? (PULSE.test(name) ? null : EFFECT_WHITE);
}

/** The built-in animation that comes closest to an effect, or undefined for a still light. */
export function effectMotion(effect: unknown): "rainbow" | "flicker" | "pulse" | undefined {
  const name = plain(effect);
  if (!name || STEADY.test(name)) return undefined;
  if (MANY.test(name)) return "rainbow";
  if (FIRE.test(name) || STORM.test(name)) return "flicker";
  return PULSE.test(name) ? "pulse" : undefined;
}
