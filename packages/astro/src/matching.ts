import type { Chart } from "./chart";
import { at, NAKSHATRAS, type Planet, SIGNS } from "./data";
import { type GunaResult, gunaMilan, type MoonStar, relation } from "./guna";
import { type Manglik, manglik } from "./manglik";

/**
 * Configurable layer over `gunaMilan` for the tradition settings: Gana table variant and
 * toggleable parihara (cancellation) rules. A cancelled dosha still scores 0 in the total; the UI
 * shows it as "mitigated" with the rule named (research dosha_cancellations.json).
 */

export type GanaTable = "A" | "B";

/** Rows = groom, columns = bride, order Deva, Manushya, Rakshasa. */
export const GANA_TABLES: Record<GanaTable, { matrix: number[][]; source: string }> = {
  A: {
    matrix: [
      [6, 6, 1],
      [5, 6, 0],
      [1, 0, 6],
    ],
    source: "Common software (AstroSage, Prokerala); OrbitUs default",
  },
  B: {
    matrix: [
      [6, 5, 1],
      [6, 6, 0],
      [0, 0, 6],
    ],
    source: "onlinejyotish.com gana-kootam",
  },
};

export type NadiRule =
  | "sameRashiDiffNak"
  | "sameNakDiffRashi"
  | "sameNakDiffPada"
  | "sameLord"
  | "lordsFriendly";
export type BhakootRule = "sameLord" | "mutualFriends";
export type GanaRule = "maitriFive" | "sameNakOrRashi";

export const PARIHARA_RULES = {
  nadi: {
    sameRashiDiffNak: { en: "Same Moon sign, different nakshatras", defaultOn: true },
    sameNakDiffRashi: { en: "Same nakshatra, different Moon signs", defaultOn: true },
    sameNakDiffPada: { en: "Same nakshatra, different pada", defaultOn: true },
    sameLord: { en: "Moon-sign lords are the same planet", defaultOn: true },
    lordsFriendly: { en: "Moon-sign lords are mutual friends", defaultOn: false },
  },
  bhakoot: {
    sameLord: { en: "Moon-sign lords are the same planet", defaultOn: true },
    mutualFriends: { en: "Moon-sign lords are mutual friends", defaultOn: true },
  },
  gana: {
    maitriFive: { en: "Moon-sign lords mutually friendly (Graha Maitri 5)", defaultOn: true },
    sameNakOrRashi: {
      en: "Same nakshatra different rasi, or same rasi different nakshatra",
      defaultOn: true,
    },
  },
} as const satisfies Record<string, Record<string, { en: string; defaultOn: boolean }>>;

export interface MatchOptions {
  ganaTable?: GanaTable;
  nadi?: NadiRule[];
  bhakoot?: BhakootRule[];
  gana?: GanaRule[];
}

const defaults = <K extends keyof typeof PARIHARA_RULES>(k: K) =>
  (Object.entries(PARIHARA_RULES[k]) as [string, { defaultOn: boolean }][])
    .filter(([, v]) => v.defaultOn)
    .map(([n]) => n);

export interface DoshaStatus {
  present: boolean;
  /** Rules (by id) that cancel it under the chosen options. */
  cancelledBy: string[];
  mitigated: boolean;
}

export interface MatchResult extends GunaResult {
  ganaTable: GanaTable;
  doshas: { nadi: DoshaStatus; bhakoot: DoshaStatus; gana: DoshaStatus };
}

const GANAS = ["Deva", "Manushya", "Rakshasa"];

export function matchWith(groom: MoonStar, bride: MoonStar, opts: MatchOptions = {}): MatchResult {
  const base = gunaMilan(groom, bride);
  const table = opts.ganaTable ?? "A";
  const g = at(NAKSHATRAS, groom.nakshatraId - 1);
  const b = at(NAKSHATRAS, bride.nakshatraId - 1);
  const gs = at(g.padas, groom.pada - 1).rashi_id;
  const bs = at(b.padas, bride.pada - 1).rashi_id;
  const gl = at(SIGNS, gs - 1).vedic_lord as Planet;
  const bl = at(SIGNS, bs - 1).vedic_lord as Planet;
  const mutual = gl !== bl && relation(gl, bl) === "friends" && relation(bl, gl) === "friends";
  const sameNak = groom.nakshatraId === bride.nakshatraId;

  const gana = at(at(GANA_TABLES[table].matrix, GANAS.indexOf(g.gana)), GANAS.indexOf(b.gana));
  const scores = { ...base.scores, gana };
  const total = Object.values(scores).reduce((a, x) => a + x, 0);

  const nadiOn = new Set(opts.nadi ?? defaults("nadi"));
  const bhakootOn = new Set(opts.bhakoot ?? defaults("bhakoot"));
  const ganaOn = new Set(opts.gana ?? defaults("gana"));

  const nadiHits: string[] = [];
  if (scores.nadi === 0) {
    if (nadiOn.has("sameRashiDiffNak") && gs === bs && !sameNak) nadiHits.push("sameRashiDiffNak");
    if (nadiOn.has("sameNakDiffRashi") && sameNak && gs !== bs) nadiHits.push("sameNakDiffRashi");
    if (nadiOn.has("sameNakDiffPada") && sameNak && groom.pada !== bride.pada)
      nadiHits.push("sameNakDiffPada");
    if (nadiOn.has("sameLord") && gl === bl) nadiHits.push("sameLord");
    if (nadiOn.has("lordsFriendly") && mutual) nadiHits.push("lordsFriendly");
  }
  const bhakootHits: string[] = [];
  if (scores.bhakoot === 0) {
    if (bhakootOn.has("sameLord") && gl === bl) bhakootHits.push("sameLord");
    if (bhakootOn.has("mutualFriends") && mutual) bhakootHits.push("mutualFriends");
  }
  const ganaPresent = gana <= 1;
  const ganaHits: string[] = [];
  if (ganaPresent) {
    if (ganaOn.has("maitriFive") && scores.grahaMaitri === 5) ganaHits.push("maitriFive");
    if (ganaOn.has("sameNakOrRashi") && ((sameNak && gs !== bs) || (gs === bs && !sameNak)))
      ganaHits.push("sameNakOrRashi");
  }
  const status = (present: boolean, hits: string[]): DoshaStatus => ({
    present,
    cancelledBy: hits,
    mitigated: present && hits.length > 0,
  });
  const band: GunaResult["band"] =
    total >= 32
      ? "Excellent"
      : total >= 26
        ? "Very good"
        : total >= 21
          ? "Good"
          : total >= 18
            ? "Average"
            : "Below traditional threshold";
  return {
    ...base,
    scores,
    total,
    band,
    nadiDoshaCancelled: base.nadiDosha && nadiHits.length > 0,
    bhakootDoshaCancelled: base.bhakootDosha && bhakootHits.length > 0,
    ganaTable: table,
    doshas: {
      nadi: status(base.nadiDosha, nadiHits),
      bhakoot: status(base.bhakootDosha, bhakootHits),
      gana: status(ganaPresent, ganaHits),
    },
  };
}

/**
 * Match-level Manglik: dosha samya (BPHS 80.48-49) — both partners effectively Manglik, or
 * neither, is treated as balanced. Only one effective = flag for the couple.
 */
export function manglikMatch(
  a: Manglik,
  b: Manglik,
): {
  balanced: boolean;
  flag: "none" | "both" | "one";
} {
  if (a.effective && b.effective) return { balanced: true, flag: "both" };
  if (!a.effective && !b.effective) return { balanced: true, flag: "none" };
  return { balanced: false, flag: "one" };
}

/** House sets by school (research manglik_rules.json). */
export const MANGLIK_HOUSES = {
  south_indian: [1, 2, 4, 7, 8, 12],
  north_indian: [1, 4, 7, 8, 12],
} as const;

export interface ManglikOptions {
  school?: keyof typeof MANGLIK_HOUSES;
  /** Extra cancellation some lists add: Mars in Simha or Kumbha in any house. Default off. */
  marsInLeoAquarius?: boolean;
}

export function manglikWith(c: Chart, opts: ManglikOptions = {}): Manglik {
  const m = manglik(c, [...MANGLIK_HOUSES[opts.school ?? "south_indian"]]);
  const marsSign = Math.floor(c.marsSidereal / 30) + 1;
  if (opts.marsInLeoAquarius && m.level !== "none" && (marsSign === 5 || marsSign === 11)) {
    const cancellations = [...m.cancellations, "Mars in Simha or Kumbha"];
    return { ...m, cancellations, effective: false };
  }
  return m;
}
