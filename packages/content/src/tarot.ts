import data from "../data/tarot.json";

/**
 * 78 Rider-Waite-Smith cards with A. E. Waite's divinatory meanings (1910, public domain), checked
 * word for word against Wikisource's "The Illustrated Key to the Tarot" (see test). Waite's wording
 * is archaic and sometimes grim ("sickness, pain, loss"): never show it raw. Write modern,
 * relationship-framed copy on top, with no negative forecasts. Tarot is for the Western lens only.
 */
export type Suit = "wands" | "cups" | "swords" | "pentacles";

export interface TarotCard {
  id: string;
  name: string;
  arcana: "major" | "minor";
  suit: Suit | null;
  value: number;
  upright: string;
  reversed: string;
}

export const TAROT: readonly TarotCard[] = data.cards as TarotCard[];
export const TAROT_SOURCE = data.source;

/** FNV-1a 32-bit hash, stable across runtimes. */
export function fnv1a(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

export interface Draw {
  card: TarotCard;
  reversed: boolean;
}

/**
 * Deterministic daily card: the same key (e.g. `${coupleId}:${localDate}`) always gives the same
 * card, so a reading never flips on refresh (a top complaint in reviews). Reversals are off by
 * default because Waite's reversed meanings are mostly negative.
 */
export function dailyCard(key: string, opts: { allowReversed?: boolean } = {}): Draw {
  const h = fnv1a(key);
  const card = TAROT[h % TAROT.length] as TarotCard;
  const reversed = opts.allowReversed === true && ((h >>> 16) & 1) === 1;
  return { card, reversed };
}
