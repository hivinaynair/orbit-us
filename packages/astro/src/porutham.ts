import type { Planet } from "./data";
import { at, NAKSHATRAS, SIGNS } from "./data";
import { type MoonStar, relation } from "./guna";

/**
 * South Indian 10 porutham (Thirumana Porutham). Counts run from the BRIDE's star/rasi to the
 * GROOM's, inclusive. Agree = 1, partial = 0.5, no = 0. Port of the research engine
 * (orbitus-research/scripts/kundli.py porutham); all 11,664 pada pairs are checked in
 * test/porutham.test.ts. Sources: rasilagnam.com/blog/learn/porutham, astrology.tamilcube.com.
 */

export type Verdict = "agree" | "partial" | "no";
export type PoruthamName =
  | "dina"
  | "gana"
  | "mahendra"
  | "streeDeergha"
  | "yoni"
  | "rasi"
  | "rasiAdhipati"
  | "vasya"
  | "rajju"
  | "vedha";

export type RajjuGroup = "Shiro" | "Kantha" | "Nabhi" | "Kati" | "Pada";

/** Nakshatra ids by Rajju (body part) group. */
export const RAJJU: Record<RajjuGroup, readonly number[]> = {
  Shiro: [5, 14, 23],
  Kantha: [4, 6, 13, 15, 22, 24],
  Nabhi: [3, 7, 12, 16, 21, 25],
  Kati: [2, 8, 11, 17, 20, 26],
  Pada: [1, 9, 10, 18, 19, 27],
};

/** Obstructing (vedha) star pairs. */
export const VEDHA: readonly (readonly [number, number])[] = [
  [1, 18],
  [2, 17],
  [3, 16],
  [4, 15],
  [6, 22],
  [7, 21],
  [8, 20],
  [9, 19],
  [10, 27],
  [11, 26],
  [12, 25],
  [13, 24],
  [5, 14],
  [14, 23],
  [5, 23],
];

/** Rasi id -> rasis it "holds" (vasya). */
export const VASYA_HOLDS: Record<number, readonly number[]> = {
  1: [5, 8],
  2: [4, 7],
  3: [6],
  4: [8, 9],
  5: [7],
  6: [12, 3],
  7: [10, 6],
  8: [4],
  9: [12],
  10: [1, 11],
  11: [1],
  12: [10],
};

/** The seven enemy yoni pairs. */
export const YONI_ENEMY: readonly (readonly [string, string])[] = [
  ["Horse", "Buffalo"],
  ["Elephant", "Lion"],
  ["Sheep", "Monkey"],
  ["Serpent", "Mongoose"],
  ["Dog", "Deer"],
  ["Cat", "Rat"],
  ["Tiger", "Cow"],
];

export interface PoruthamOptions {
  /** Sthree Deergha thresholds (count from bride): agree at >= agree, partial at >= partial. */
  streeDeergha?: { agree: number; partial: number };
  /** Treat same rasi as Vasya agreement (some almanacs do). Default false, as the research engine. */
  sameRasiVasya?: boolean;
}

export interface PoruthamResult {
  starCount: number;
  rasiCount: number;
  checks: Record<PoruthamName, Verdict>;
  scoreOf10: number;
  rajjuGroup: [RajjuGroup, RajjuGroup];
  /** Rajju or Vedha failing; traditionally weighed above the score. */
  seriousFlags: ("rajju" | "vedha")[];
  /** Rule of thumb: about 6 of 10 agree with Rajju and Vedha clear. */
  band: "Excellent" | "Good" | "Average" | "Low";
}

export const rajjuOf = (nak: number): RajjuGroup =>
  (Object.keys(RAJJU) as RajjuGroup[]).find((g) => RAJJU[g].includes(nak)) as RajjuGroup;

const VALUE: Record<Verdict, number> = { agree: 1, partial: 0.5, no: 0 };

export function porutham(
  bride: MoonStar,
  groom: MoonStar,
  opts: PoruthamOptions = {},
): PoruthamResult {
  const bn = bride.nakshatraId;
  const gn = groom.nakshatraId;
  const b = at(NAKSHATRAS, bn - 1);
  const g = at(NAKSHATRAS, gn - 1);
  const br = at(b.padas, bride.pada - 1).rashi_id;
  const gr = at(g.padas, groom.pada - 1).rashi_id;
  const cnt = ((((gn - bn) % 27) + 27) % 27) + 1;
  const rc = ((((gr - br) % 12) + 12) % 12) + 1;
  const sd = opts.streeDeergha ?? { agree: 13, partial: 7 };

  const ganas = new Set([b.gana, g.gana]);
  const yonis = [b.yoni, g.yoni];
  const lb = at(SIGNS, br - 1).vedic_lord as Planet;
  const lg = at(SIGNS, gr - 1).vedic_lord as Planet;
  const rels = new Set([relation(lb, lg), relation(lg, lb)]);
  const rb = rajjuOf(bn);
  const rg = rajjuOf(gn);

  const checks: Record<PoruthamName, Verdict> = {
    dina: [2, 4, 6, 8, 0].includes(cnt % 9) ? "agree" : "no",
    gana:
      ganas.size === 1 ? "agree" : ganas.has("Deva") && ganas.has("Manushya") ? "partial" : "no",
    mahendra: [4, 7, 10, 13, 16, 19, 22, 25].includes(cnt) ? "agree" : "no",
    streeDeergha: cnt >= sd.agree ? "agree" : cnt >= sd.partial ? "partial" : "no",
    yoni:
      yonis[0] === yonis[1]
        ? "agree"
        : YONI_ENEMY.some(
              ([x, y]) => (x === yonis[0] && y === yonis[1]) || (y === yonis[0] && x === yonis[1]),
            )
          ? "no"
          : "partial",
    rasi: [1, 3, 4, 7, 10, 11].includes(rc) ? "agree" : rc === 9 ? "partial" : "no",
    rasiAdhipati:
      lb === lg || (rels.size === 1 && rels.has("friends"))
        ? "agree"
        : rels.has("enemies")
          ? "no"
          : "partial",
    vasya:
      (VASYA_HOLDS[br] ?? []).includes(gr) ||
      (VASYA_HOLDS[gr] ?? []).includes(br) ||
      (opts.sameRasiVasya === true && br === gr)
        ? "agree"
        : "no",
    rajju: rb === rg ? "no" : "agree",
    vedha: VEDHA.some(([x, y]) => (x === bn && y === gn) || (x === gn && y === bn))
      ? "no"
      : "agree",
  };
  const scoreOf10 = Object.values(checks).reduce((s, v) => s + VALUE[v], 0);
  const seriousFlags = (["rajju", "vedha"] as const).filter((k) => checks[k] === "no");
  const band =
    seriousFlags.length > 0
      ? "Low"
      : scoreOf10 >= 6.5
        ? "Excellent"
        : scoreOf10 >= 4.5
          ? "Good"
          : scoreOf10 >= 3
            ? "Average"
            : "Low";
  return {
    starCount: cnt,
    rasiCount: rc,
    checks,
    scoreOf10,
    rajjuGroup: [rb, rg],
    seriousFlags,
    band,
  };
}
