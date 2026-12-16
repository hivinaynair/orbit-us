import "server-only";
import {
  chart,
  GUNA_MAX,
  type GunaScores,
  gunaMilan,
  type MatchResult,
  type MoonStar,
  matchWith,
  NAKSHATRAS,
  unknownTimeOptions,
} from "@repo/astro";
import { dobToIso, isoToDob, time24hToLabel, timeTo24h } from "./format";
import { findPlace } from "./place-lookup";
import { APPROX_TIME_OPTIONS, validateBirthDate } from "./places";

const DEFAULT_TZ = "Asia/Kolkata";

export interface QuickPerson {
  name: string;
  dob: string;
  time: string;
  approxTimeLabel: string | null;
  place: string;
  placeId: string | null;
}

export interface QuickMatchResult {
  you: { name: string; nakshatra: string; timeKnown: boolean };
  them: { name: string; nakshatra: string; timeKnown: boolean };
  /** Most likely score, to the nearest half guna. */
  score: number;
  total: number;
  /** Lowest and highest score the unknown times (and groom/bride order) allow. */
  range: [number, number];
  /** Share of all nakshatra-pada pairings that score lower, 0 to 10, rounded. */
  inTen: number;
  headline: string;
  summary: string;
  cards: { badge: "Tradition" | "Research-backed"; title: string; body: string }[];
  footnote: string;
}

/** What each koota is about, in plain words, with its maximum. */
const KOOTA: Record<keyof GunaScores, { max: number; name: string; about: string }> = {
  nadi: { max: 8, name: "Nadi", about: "health together" },
  bhakoot: { max: 7, name: "Bhakoot", about: "family life" },
  gana: { max: 6, name: "Gana", about: "temperament" },
  grahaMaitri: { max: 5, name: "Graha Maitri", about: "friendship" },
  yoni: { max: 4, name: "Yoni", about: "closeness" },
  tara: { max: 3, name: "Tara", about: "luck together" },
  vashya: { max: 2, name: "Vashya", about: "mutual pull" },
  varna: { max: 1, name: "Varna", about: "shared outlook" },
};
const ORDER = Object.keys(KOOTA) as (keyof GunaScores)[];

/** Every nakshatra-pada pairing scored once, to place a couple against all others. */
let allTotals: number[] | null = null;
function totals(): number[] {
  if (allTotals) return allTotals;
  const out: number[] = [];
  for (let a = 1; a <= 27; a++)
    for (let ap = 1; ap <= 4; ap++)
      for (let b = 1; b <= 27; b++)
        for (let bp = 1; bp <= 4; bp++)
          out.push(gunaMilan({ nakshatraId: a, pada: ap }, { nakshatraId: b, pada: bp }).total);
  allTotals = out;
  return out;
}

function minutes(hhmm: string): number {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

type Star = MoonStar & { weight: number };

/** Moon positions that fit a person's details: one with an exact time, several without. */
function stars(p: QuickPerson): { stars: Star[]; timeKnown: boolean } | { error: string } {
  const date = dobToIso(p.dob);
  if (!date) return { error: "date" };
  const place = findPlace(p.placeId);
  const tz = place?.timezone ?? DEFAULT_TZ;
  const time = p.approxTimeLabel ? null : p.time.trim() ? timeTo24h(p.time) : null;
  if (time) {
    const c = chart({ date, time, tz, lat: place?.lat, lon: place?.lon });
    return {
      stars: [{ nakshatraId: c.nakshatraId, pada: c.pada, weight: 1 }],
      timeKnown: true,
    };
  }
  const window =
    APPROX_TIME_OPTIONS.find((w) => w.label === p.approxTimeLabel) ?? APPROX_TIME_OPTIONS.at(-1);
  const options = unknownTimeOptions(
    date,
    tz,
    minutes(window?.start ?? "00:00"),
    minutes(window?.end ?? "24:00"),
  );
  return {
    stars: options.map((o) => ({ nakshatraId: o.nakshatraId, pada: o.pada, weight: o.shareOfDay })),
    timeKnown: false,
  };
}

const half = (x: number) => Math.round(x * 2) / 2;
const nakName = (id: number) => NAKSHATRAS[id - 1]?.name ?? "";
const top = (list: Star[]) => list.reduce((a, b) => (b.weight > a.weight ? b : a));

/** Reasons a person's details can't be used, keyed "you" / "them". */
export function checkQuickPerson(p: QuickPerson): string | null {
  if (!p.name.trim()) return "Add a first name or nickname.";
  const dob = validateBirthDate(p.dob);
  if (dob.under18) return "Quick match is for adults 18 and over.";
  if (!dob.valid) return dob.error ?? "Check the date of birth.";
  if (p.place.trim() && !p.placeId) return "Pick the city from the list, or clear it.";
  if (!p.approxTimeLabel && p.time.trim() && !timeTo24h(p.time))
    return "Enter the time like 06:20 AM, or leave it empty.";
  return null;
}

/**
 * Ashtakoota for two people from their birth details. Groom/bride order isn't asked, so the
 * headline score is the average of both orders; the range covers both orders and every Moon
 * position an unknown time allows.
 */
export function quickMatch(you: QuickPerson, them: QuickPerson): QuickMatchResult | null {
  const a = stars(you);
  const b = stars(them);
  if ("error" in a || "error" in b) return null;

  const sa = top(a.stars);
  const sb = top(b.stars);
  const ab: MatchResult = matchWith(sa, sb);
  const ba: MatchResult = matchWith(sb, sa);
  const score = half((ab.total + ba.total) / 2);

  let lo = Number.POSITIVE_INFINITY;
  let hi = 0;
  for (const x of a.stars)
    for (const y of b.stars) {
      // Same both-orders average as the headline score, so only the time moves it.
      const t = half((gunaMilan(x, y).total + gunaMilan(y, x).total) / 2);
      lo = Math.min(lo, t);
      hi = Math.max(hi, t);
    }

  const all = totals();
  const below = all.filter((t) => t < score).length / all.length;
  const inTen = Math.round(below * 10);

  // Average both orders koota by koota, then talk about the strongest and weakest areas.
  const scores = Object.fromEntries(
    ORDER.map((k) => [k, (ab.scores[k] + ba.scores[k]) / 2]),
  ) as Record<keyof GunaScores, number>;
  const full = ORDER.filter((k) => scores[k] >= KOOTA[k].max);
  const weakest = [...ORDER]
    .filter((k) => scores[k] / KOOTA[k].max < 0.5)
    .sort((x, y) => KOOTA[y].max - KOOTA[x].max)[0];

  const band =
    score >= 32
      ? "An excellent match"
      : score >= 26
        ? "A very good match"
        : score >= 21
          ? "A good match"
          : score >= 18
            ? "A fair match"
            : "Below the usual bar";
  // Nadi is full for most pairs, so the headline names another strength when there is one.
  const strongest =
    full.find((k) => k !== "nadi") ??
    full[0] ??
    [...ORDER].sort((x, y) => scores[y] / KOOTA[y].max - scores[x] / KOOTA[x].max)[0];
  const headline = `${band}, strong in ${KOOTA[strongest ?? "gana"].about}`;

  const flagged: { name: string; cancelled: boolean }[] = [];
  if (ab.doshas.nadi.present)
    flagged.push({ name: "Nadi", cancelled: ab.doshas.nadi.mitigated && ba.doshas.nadi.mitigated });
  if (ab.doshas.bhakoot.present)
    flagged.push({
      name: "Bhakoot",
      cancelled: ab.doshas.bhakoot.mitigated && ba.doshas.bhakoot.mitigated,
    });

  const compare =
    inTen >= 6
      ? `Higher than about ${inTen} in 10 pairs`
      : inTen <= 3
        ? `Lower than about ${10 - inTen} in 10 pairs`
        : "About the middle of all pairs";
  const flagLine =
    flagged.length === 0
      ? "Tradition doesn’t flag any area for you two."
      : flagged.length === 1
        ? `${flagged[0]?.name} is the one area tradition flags${
            flagged[0]?.cancelled ? ", and many traditions cancel it for you two." : "."
          }`
        : `Tradition flags ${flagged.map((f) => f.name).join(" and ")}${
            flagged.every((f) => f.cancelled)
              ? ", and many traditions cancel both for you two."
              : "."
          }`;
  const summary = `${compare}; 18 is the usual bar. ${flagLine}`;

  const clicks = full.slice(0, 2);
  const clickBody =
    clicks.length > 0
      ? `${clicks.map((k) => KOOTA[k].name).join(" and ")} score${clicks.length === 1 ? "s" : ""} full marks: by tradition, good ${clicks.map((k) => KOOTA[k].about).join(" and ")}.`
      : `Your best area is ${KOOTA[strongest ?? "gana"].name}, about ${KOOTA[strongest ?? "gana"].about}.`;

  let talkTitle = "Worth a talk";
  let talkBody: string;
  if (weakest) {
    const f = flagged.find((x) => x.name === KOOTA[weakest].name);
    talkBody = `${KOOTA[weakest].name} scores ${scores[weakest]} of ${KOOTA[weakest].max} here, about ${KOOTA[weakest].about}.${
      f?.cancelled
        ? " Many astrologers set it aside when the Moon sign lords are friends, as yours are."
        : " A good thing to talk about openly, not a verdict."
    }`;
  } else {
    talkTitle = "Nothing flagged";
    talkBody = "Every area scores at least half marks. Tradition sees no area to worry about.";
  }

  const missing = [you, them]
    .map((p, i) => ({ p, known: i === 0 ? a.timeKnown : b.timeKnown }))
    .filter((x) => !x.known)
    .map((x) => x.p.name.trim());
  const footBits = ["Ashtakoota with Lahiri ayanamsa."];
  if (missing.length === 2)
    footBits.push("Neither birth time is known, so Lagna-based checks are left out.");
  else if (missing.length === 1)
    footBits.push(`${missing[0]}’s birth time is missing, so Lagna-based checks are left out.`);
  if (hi - lo >= 1)
    footBits.push(`Depending on exact birth times, the score could be ${lo} to ${hi}.`);

  return {
    you: { name: you.name.trim(), nakshatra: nakName(sa.nakshatraId), timeKnown: a.timeKnown },
    them: { name: them.name.trim(), nakshatra: nakName(sb.nakshatraId), timeKnown: b.timeKnown },
    score,
    total: GUNA_MAX,
    range: [lo, hi],
    inTen,
    headline,
    summary,
    cards: [
      { badge: "Tradition", title: "Where you click", body: clickBody },
      { badge: "Tradition", title: talkTitle, body: talkBody },
      {
        badge: "Research-backed",
        title: "Scores aren’t destiny",
        body: "How couples repair after a disagreement predicts more than any match score. That part is yours to practise.",
      },
    ],
    footnote: footBits.join(" "),
  };
}

/** A stored profile or guest row, as quickMatch input. */
export function personFromRow(row: {
  name: string | null;
  birthDate: string | null;
  birthTime: string | null;
  birthTimeWindow: string | null;
  birthPlaceId: string | null;
}): QuickPerson | null {
  if (!row.birthDate) return null;
  const window = APPROX_TIME_OPTIONS.find((w) => w.id === row.birthTimeWindow);
  return {
    name: row.name ?? "",
    dob: isoToDob(row.birthDate),
    time: time24hToLabel(row.birthTime),
    approxTimeLabel: row.birthTime ? null : (window?.label ?? null),
    place: "",
    placeId: row.birthPlaceId,
  };
}
