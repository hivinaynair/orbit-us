/**
 * Western (tropical) zodiac for the Western lens. Tropical, not sidereal: a Western user born
 * 11 Apr is an Aries Sun even though the Lahiri sidereal Sun is in Pisces. Vedic signs live in
 * @repo/astro. Pair themes are traditional astrology, labelled as tradition in the UI; no pair
 * is "bad" and none is scored.
 */
export type Element = "Fire" | "Earth" | "Air" | "Water";
export type Modality = "Cardinal" | "Fixed" | "Mutable";

export interface WesternSign {
  id: number;
  name: string;
  nameHi: string;
  element: Element;
  modality: Modality;
  ruler: string;
  modernRuler: string;
  /** Approximate tropical Sun dates; use the ephemeris for cusp birthdays. */
  sunDates: string;
  startDeg: number;
}

const S = (
  id: number,
  name: string,
  nameHi: string,
  element: Element,
  modality: Modality,
  ruler: string,
  modernRuler: string,
  sunDates: string,
): WesternSign => ({
  id,
  name,
  nameHi,
  element,
  modality,
  ruler,
  modernRuler,
  sunDates,
  startDeg: (id - 1) * 30,
});

export const WESTERN_SIGNS: readonly WesternSign[] = [
  S(1, "Aries", "मेष", "Fire", "Cardinal", "Mars", "Mars", "Mar 21-Apr 19"),
  S(2, "Taurus", "वृषभ", "Earth", "Fixed", "Venus", "Venus", "Apr 20-May 20"),
  S(3, "Gemini", "मिथुन", "Air", "Mutable", "Mercury", "Mercury", "May 21-Jun 20"),
  S(4, "Cancer", "कर्क", "Water", "Cardinal", "Moon", "Moon", "Jun 21-Jul 22"),
  S(5, "Leo", "सिंह", "Fire", "Fixed", "Sun", "Sun", "Jul 23-Aug 22"),
  S(6, "Virgo", "कन्या", "Earth", "Mutable", "Mercury", "Mercury", "Aug 23-Sep 22"),
  S(7, "Libra", "तुला", "Air", "Cardinal", "Venus", "Venus", "Sep 23-Oct 22"),
  S(8, "Scorpio", "वृश्चिक", "Water", "Fixed", "Mars", "Pluto", "Oct 23-Nov 21"),
  S(9, "Sagittarius", "धनु", "Fire", "Mutable", "Jupiter", "Jupiter", "Nov 22-Dec 21"),
  S(10, "Capricorn", "मकर", "Earth", "Cardinal", "Saturn", "Saturn", "Dec 22-Jan 19"),
  S(11, "Aquarius", "कुंभ", "Air", "Fixed", "Saturn", "Uranus", "Jan 20-Feb 18"),
  S(12, "Pisces", "मीन", "Water", "Mutable", "Jupiter", "Neptune", "Feb 19-Mar 20"),
];

/** Tropical sign from ecliptic longitude of date (degrees). */
export function tropicalSign(longitudeDeg: number): WesternSign {
  const l = ((longitudeDeg % 360) + 360) % 360;
  return WESTERN_SIGNS[Math.floor(l / 30)] as WesternSign;
}

export type Aspect =
  | "Conjunction"
  | "Semi-sextile"
  | "Sextile"
  | "Square"
  | "Trine"
  | "Quincunx"
  | "Opposition";

const ASPECTS: Aspect[] = [
  "Conjunction",
  "Semi-sextile",
  "Sextile",
  "Square",
  "Trine",
  "Quincunx",
  "Opposition",
];

/** Traditional theme plus a gentle line for UI copy (no forecasts, no verdicts). */
export const ASPECT_THEME: Record<Aspect, { theme: string; line: string }> = {
  Conjunction: { theme: "Same sign", line: "Tradition says you see the world in a similar way." },
  "Semi-sextile": {
    theme: "Neighbouring",
    line: "Tradition says you balance each other's next step.",
  },
  Sextile: { theme: "Supportive", line: "Tradition says easy friendship and shared plans." },
  Square: {
    theme: "Tension",
    line: "Tradition says different rhythms that can push you both to grow.",
  },
  Trine: { theme: "Harmonious", line: "Tradition says a natural, easy flow." },
  Quincunx: { theme: "Adjusting", line: "Tradition says you learn each other's ways over time." },
  Opposition: {
    theme: "Magnetic polarity",
    line: "Tradition says opposites that attract and complete.",
  },
};

export interface WesternPair {
  a: WesternSign;
  b: WesternSign;
  elementRelation: "same" | "complementary" | "contrasting";
  modalityRelation: "same" | "different";
  distance: number;
  aspect: Aspect;
  theme: string;
  line: string;
}

const COMPLEMENT: Record<Element, Element> = {
  Fire: "Air",
  Air: "Fire",
  Earth: "Water",
  Water: "Earth",
};

export function westernPair(aId: number, bId: number): WesternPair {
  const a = WESTERN_SIGNS[aId - 1];
  const b = WESTERN_SIGNS[bId - 1];
  if (!a || !b) throw new RangeError("sign ids are 1-12");
  const d = (((bId - aId) % 12) + 12) % 12;
  const distance = Math.min(d, 12 - d);
  const aspect = ASPECTS[distance] as Aspect;
  return {
    a,
    b,
    elementRelation:
      a.element === b.element
        ? "same"
        : COMPLEMENT[a.element] === b.element
          ? "complementary"
          : "contrasting",
    modalityRelation: a.modality === b.modality ? "same" : "different",
    distance,
    aspect,
    ...ASPECT_THEME[aspect],
  };
}
