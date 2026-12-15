import { at, NAKSHATRAS, type Planet, SIGNS } from "./data";

/**
 * Ashtakoota (Guna Milan), North Indian / Muhurta Chintamani tables, from Moon nakshatra + pada.
 * Regional almanacs differ by a point or two (mainly Vashya, Yoni, Gana); see research
 * site_crosscheck.csv: matches AstroSage exactly in 4 of 6 couples, Prokerala in 4 of 6.
 */

export const YONI = [
  "Horse",
  "Elephant",
  "Sheep",
  "Serpent",
  "Dog",
  "Cat",
  "Rat",
  "Cow",
  "Buffalo",
  "Tiger",
  "Deer",
  "Monkey",
  "Mongoose",
  "Lion",
] as const;
const YONI_M = [
  [4, 2, 2, 3, 2, 2, 2, 1, 0, 1, 3, 3, 2, 1],
  [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0],
  [2, 3, 4, 2, 1, 2, 1, 3, 3, 1, 2, 0, 3, 1],
  [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2],
  [2, 2, 1, 2, 4, 2, 1, 2, 2, 1, 0, 2, 1, 1],
  [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 3, 3, 2, 1],
  [2, 2, 1, 1, 1, 0, 4, 2, 2, 2, 2, 2, 1, 2],
  [1, 2, 3, 1, 2, 2, 2, 4, 3, 0, 3, 2, 2, 1],
  [0, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1],
  [1, 1, 1, 2, 1, 1, 2, 0, 1, 4, 1, 1, 2, 1],
  [3, 2, 2, 2, 0, 3, 2, 3, 2, 1, 4, 2, 2, 1],
  [3, 3, 0, 2, 2, 3, 2, 2, 2, 1, 2, 4, 3, 2],
  [2, 2, 3, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 2],
  [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 4],
];

type Relation = "self" | "friends" | "neutral" | "enemies";
const FRIEND: Record<Planet, { friends: Planet[]; neutral: Planet[]; enemies: Planet[] }> = {
  Sun: { friends: ["Moon", "Mars", "Jupiter"], neutral: ["Mercury"], enemies: ["Venus", "Saturn"] },
  Moon: {
    friends: ["Sun", "Mercury"],
    neutral: ["Mars", "Jupiter", "Venus", "Saturn"],
    enemies: [],
  },
  Mars: { friends: ["Sun", "Moon", "Jupiter"], neutral: ["Venus", "Saturn"], enemies: ["Mercury"] },
  Mercury: { friends: ["Sun", "Venus"], neutral: ["Mars", "Jupiter", "Saturn"], enemies: ["Moon"] },
  Jupiter: { friends: ["Sun", "Moon", "Mars"], neutral: ["Saturn"], enemies: ["Mercury", "Venus"] },
  Venus: { friends: ["Mercury", "Saturn"], neutral: ["Mars", "Jupiter"], enemies: ["Sun", "Moon"] },
  Saturn: { friends: ["Mercury", "Venus"], neutral: ["Jupiter"], enemies: ["Sun", "Moon", "Mars"] },
};

export function relation(a: Planet, b: Planet): Relation {
  if (a === b) return "self";
  if (FRIEND[a].friends.includes(b)) return "friends";
  if (FRIEND[a].neutral.includes(b)) return "neutral";
  return "enemies";
}

const MAITRI: Record<string, number> = {
  "friends|friends": 5,
  "friends|neutral": 4,
  "neutral|neutral": 3,
  "enemies|friends": 1,
  "enemies|neutral": 0.5,
  "enemies|enemies": 0,
};
function grahaMaitri(a: Planet, b: Planet): number {
  if (a === b) return 5;
  return MAITRI[[relation(a, b), relation(b, a)].sort().join("|")] ?? 0;
}

const VASHYA_GROUPS = ["Chatushpada", "Manava", "Jalachara", "Vanachara", "Keeta"];
const VASHYA_M = [
  [2, 1, 1, 0.5, 1],
  [1, 2, 0.5, 0, 1],
  [1, 0.5, 2, 1, 1],
  [0.5, 0, 1, 2, 0],
  [1, 1, 1, 0, 2],
];
function vashyaOf(signId: number, degInSign: number): string {
  const v = at(SIGNS, signId - 1).vashya_group;
  if (!v.includes("/")) return v;
  const [first = "", second = ""] = v.split(" / ").map((x) => x.split(" (")[0] ?? "");
  return degInSign < 15 ? first : second;
}

const GANA = ["Deva", "Manushya", "Rakshasa"];
const GANA_M = [
  [6, 6, 1],
  [5, 6, 0],
  [1, 0, 6],
];

function tara(from: number, to: number): number {
  const r = ((((to - from) % 27) + 27) % 27) + 1;
  return [3, 5, 7].includes(r % 9) ? 0 : 1.5;
}

function bhakoot(s1: number, s2: number): number {
  const d1 = ((((s2 - s1) % 12) + 12) % 12) + 1;
  const d2 = ((((s1 - s2) % 12) + 12) % 12) + 1;
  const pair = [d1, d2].sort((a, b) => a - b).join("/");
  return ["2/12", "5/9", "6/8"].includes(pair) ? 0 : 7;
}

export interface MoonStar {
  nakshatraId: number;
  pada: number;
}

export interface GunaScores {
  varna: number;
  vashya: number;
  tara: number;
  yoni: number;
  grahaMaitri: number;
  gana: number;
  bhakoot: number;
  nadi: number;
}

export interface GunaResult {
  groomRashi: string;
  brideRashi: string;
  scores: GunaScores;
  total: number;
  nadiDosha: boolean;
  nadiDoshaCancelled: boolean;
  bhakootDosha: boolean;
  bhakootDoshaCancelled: boolean;
  band: "Excellent" | "Very good" | "Good" | "Average" | "Below traditional threshold";
}

export const GUNA_MAX = 36;

function band(total: number): GunaResult["band"] {
  if (total >= 32) return "Excellent";
  if (total >= 26) return "Very good";
  if (total >= 21) return "Good";
  if (total >= 18) return "Average";
  return "Below traditional threshold";
}

/** Traditional scheme keeps the groom/bride direction (Varna, Vashya, Gana are asymmetric). */
export function gunaMilan(groom: MoonStar, bride: MoonStar): GunaResult {
  const g = at(NAKSHATRAS, groom.nakshatraId - 1);
  const b = at(NAKSHATRAS, bride.nakshatraId - 1);
  const gp = at(g.padas, groom.pada - 1);
  const bp = at(b.padas, bride.pada - 1);
  const gs = gp.rashi_id;
  const bs = bp.rashi_id;
  const gSign = at(SIGNS, gs - 1);
  const bSign = at(SIGNS, bs - 1);
  const gl = gSign.vedic_lord as Planet;
  const bl = bSign.vedic_lord as Planet;
  const scores: GunaScores = {
    varna: gSign.varna_rank >= bSign.varna_rank ? 1 : 0,
    vashya: at(
      at(VASHYA_M, VASHYA_GROUPS.indexOf(vashyaOf(gs, (gp.start_deg % 30) + 0.01))),
      VASHYA_GROUPS.indexOf(vashyaOf(bs, (bp.start_deg % 30) + 0.01)),
    ),
    tara: tara(bride.nakshatraId, groom.nakshatraId) + tara(groom.nakshatraId, bride.nakshatraId),
    yoni: at(
      at(YONI_M, YONI.indexOf(g.yoni as (typeof YONI)[number])),
      YONI.indexOf(b.yoni as (typeof YONI)[number]),
    ),
    grahaMaitri: grahaMaitri(gl, bl),
    gana: at(at(GANA_M, GANA.indexOf(g.gana)), GANA.indexOf(b.gana)),
    bhakoot: bhakoot(gs, bs),
    nadi: g.nadi !== b.nadi ? 8 : 0,
  };
  const total = Object.values(scores).reduce((a, x) => a + x, 0);
  const mutualFriends =
    gl !== bl && relation(gl, bl) === "friends" && relation(bl, gl) === "friends";
  const nadiDosha = scores.nadi === 0;
  const bhakootDosha = scores.bhakoot === 0;
  return {
    groomRashi: gSign.rashi,
    brideRashi: bSign.rashi,
    scores,
    total,
    nadiDosha,
    nadiDoshaCancelled:
      nadiDosha &&
      (gl === bl ||
        (groom.nakshatraId === bride.nakshatraId && (groom.pada !== bride.pada || gs !== bs))),
    bhakootDosha,
    bhakootDoshaCancelled: bhakootDosha && (gl === bl || mutualFriends),
    band: band(total),
  };
}
