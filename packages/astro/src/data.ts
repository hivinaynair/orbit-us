import nakshatras from "./data/nakshatras.json";
import signs from "./data/zodiac-signs.json";

export type Planet = "Sun" | "Moon" | "Mars" | "Mercury" | "Jupiter" | "Venus" | "Saturn";
export type Nakshatra = (typeof nakshatras)[number];
export type Sign = (typeof signs)[number];

export const NAKSHATRAS: Nakshatra[] = nakshatras;
export const SIGNS: Sign[] = signs;
/** 13°20′, one nakshatra. */
export const NAK_SPAN = 40 / 3;

/** Index into a fixed table; throws instead of returning undefined. */
export function at<T>(list: readonly T[], index: number): T {
  const v = list[index];
  if (v === undefined) throw new RangeError(`index ${index} out of range`);
  return v;
}
