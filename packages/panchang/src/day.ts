import { localToUtc, NAK_SPAN, NAKSHATRAS } from "@repo/astro";
import * as ae from "astronomy-engine";
import {
  AMAVASYA,
  CHALDEAN,
  CHOGHADIYA,
  CHOGHADIYA_ORDER,
  type ChoghadiyaName,
  KARANA_FIXED,
  KARANA_MOVABLE,
  type Named,
  PAKSHA,
  type Planet,
  type Quality,
  TITHI,
  VARA,
  YOGA,
} from "./names";
import {
  elongation,
  moonSidereal,
  nextBoundary,
  type Place,
  riseSet,
  sunMoon,
  yogaAngle,
} from "./sky";

export interface Window {
  start: Date;
  end: Date;
}

export interface Element extends Named {
  /** When this element ends (may be after the next sunrise). */
  endsAt: Date;
}

export interface Segment extends Window, Named {
  name: ChoghadiyaName;
  lord: Planet;
  quality: Quality;
  /** Vaar Vela / Kaal Vela (day) or Kaal Ratri (night): avoided for auspicious starts. */
  vela?: "Vaar Vela" | "Kaal Vela" | "Kaal Ratri";
}

export interface Hora extends Window {
  lord: Planet;
}

export interface DayPanchang {
  date: string;
  place: Place;
  sunrise: Date;
  sunset: Date;
  nextSunrise: Date;
  moonrise: Date | null;
  moonset: Date | null;
  /** Length of daytime and night in minutes. */
  dinamana: number;
  ratrimana: number;
  vara: Named & { index: number; lord: Planet };
  /** Elements in force at sunrise, with their end times. */
  tithi: Element & { index: number; paksha: Named };
  nakshatra: Element & { id: number; pada: number };
  yoga: Element & { index: number };
  karana: Element;
  /** Lahiri ayanamsa at sunrise, degrees. */
  ayanamsa: number;
  muhurta: {
    brahma: Window;
    /** None on Wednesdays (Drik Panchang convention). */
    abhijit: Window | null;
    vijaya: Window;
    godhuliApprox: Window;
    nishita: Window;
  };
  inauspicious: {
    rahuKaal: Window;
    yamaganda: Window;
    gulikaKaal: Window;
    durMuhurtam: Window[];
  };
  choghadiya: { day: Segment[]; night: Segment[] };
  hora: { day: Hora[]; night: Hora[] };
}

/** 1-based eighth of daytime, by weekday (0 = Sunday). */
export const RAHU_PART = [8, 2, 7, 5, 6, 4, 3] as const;
export const YAMAGANDA_PART = [5, 4, 3, 2, 1, 7, 6] as const;
export const GULIKA_PART = [7, 6, 5, 4, 3, 2, 1] as const;
/** Dur Muhurtam: 1-based day muhurtas (of 15); negative = night muhurta. */
export const DUR_MUHURTAM: readonly (readonly number[])[] = [
  [14],
  [9, 12],
  [4, -7],
  [8],
  [6, 12],
  [4, 9],
  [1, 2],
];
/** 1-based choghadiya segment carrying the vela, by weekday. */
export const VAAR_VELA = [4, 7, 2, 5, 8, 3, 6] as const;
export const KAAL_VELA = [5, 2, 6, 3, 7, 4, 8] as const;
export const KAAL_RATRI = [6, 4, 2, 7, 5, 3, 8] as const;

const part = (start: Date, end: Date, n: number, i: number): Window => {
  const len = (end.getTime() - start.getTime()) / n;
  return {
    start: new Date(start.getTime() + len * i),
    end: new Date(start.getTime() + len * (i + 1)),
  };
};
const at = <T>(list: readonly T[], i: number): T => {
  const v = list[i];
  if (v === undefined) throw new RangeError(`index ${i}`);
  return v;
};

function tithiAt(d: Date) {
  const e = elongation(d);
  const index = Math.floor(e / 12) + 1; // 1..30
  const paksha = index <= 15 ? PAKSHA.shukla : PAKSHA.krishna;
  const n = index <= 15 ? index : index - 15;
  const name = index === 30 ? AMAVASYA : at(TITHI, n - 1);
  return { index, paksha, ...name, endsAt: nextBoundary(elongation, d, 12) };
}

export function karanaFor(halfTithi: number): Named {
  // halfTithi 1..60
  if (halfTithi === 1) return KARANA_FIXED.kimstughna;
  if (halfTithi === 58) return KARANA_FIXED.shakuni;
  if (halfTithi === 59) return KARANA_FIXED.chatushpada;
  if (halfTithi === 60) return KARANA_FIXED.naga;
  return at(KARANA_MOVABLE, (halfTithi - 2) % 7);
}

function choghadiyaSeq(first: ChoghadiyaName, step: number): ChoghadiyaName[] {
  const i0 = CHOGHADIYA_ORDER.indexOf(first);
  return Array.from({ length: 8 }, (_, k) => at(CHOGHADIYA_ORDER, (((i0 + k * step) % 7) + 7) % 7));
}
const lordToChog = (p: Planet) =>
  CHOGHADIYA_ORDER.find((c) => CHOGHADIYA[c].lord === p) as ChoghadiyaName;

/** Day choghadiya starts with the weekday lord and walks +1; night starts with the lord of the
 * 5th weekday and walks -2 (verified against Drik Panchang for Sun, Mon, Thu). */
export function choghadiyaNames(weekday: number): {
  day: ChoghadiyaName[];
  night: ChoghadiyaName[];
} {
  return {
    day: choghadiyaSeq(lordToChog(at(VARA, weekday).lord), 1),
    night: choghadiyaSeq(lordToChog(at(VARA, (weekday + 4) % 7).lord), -2),
  };
}

function segments(
  names: ChoghadiyaName[],
  start: Date,
  end: Date,
  vela: [number, Segment["vela"]][],
): Segment[] {
  return names.map((name, i) => {
    const c = CHOGHADIYA[name];
    const s: Segment = { ...part(start, end, 8, i), ...c, name };
    const v = vela.find(([n]) => n === i + 1);
    if (v) s.vela = v[1];
    return s;
  });
}

function horas(start: Date, end: Date, firstLord: Planet): Hora[] {
  const i0 = CHALDEAN.indexOf(firstLord);
  return Array.from({ length: 12 }, (_, k) => ({
    ...part(start, end, 12, k),
    lord: at(CHALDEAN, (i0 + k) % 7),
  }));
}

/**
 * Moonrise/moonset as Drik Panchang gives them: the Moon's centre crossing the true horizon
 * (no refraction, no semi-diameter), first after sunrise. Matches Drik within ~30 s, whereas the
 * upper-limb-plus-refraction convention used for the Sun runs ~4 minutes off for the Moon.
 */
function moonCrossing(place: Place, direction: 1 | -1, after: Date): Date | null {
  const obs = new ae.Observer(place.lat, place.lon, place.elevation ?? 0);
  return ae.SearchAltitude(ae.Body.Moon, obs, direction, after, 1, 0)?.date ?? null;
}

/** Weekday of a civil date (0 = Sunday), independent of the host time zone. */
export function weekdayOf(date: string): number {
  const [y = 0, m = 1, d = 1] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/**
 * Panchang for one civil date at a place: sunrise on that date to the next sunrise.
 * Returns null where the Sun does not rise or set (polar day/night).
 */
export function dayPanchang(date: string, place: Place): DayPanchang | null {
  const midnight = localToUtc(date, "00:00", place.tz);
  const sunrise = riseSet(ae.Body.Sun, place, 1, midnight, 1);
  if (!sunrise) return null;
  const sunset = riseSet(ae.Body.Sun, place, -1, sunrise, 1);
  if (!sunset) return null;
  const nextSunrise = riseSet(ae.Body.Sun, place, 1, sunset, 1);
  if (!nextSunrise) return null;
  const wd = weekdayOf(date);
  const vara = at(VARA, wd);

  const tithi = tithiAt(sunrise);
  const moon = moonSidereal(sunrise);
  const nak = at(NAKSHATRAS, Math.floor(moon / NAK_SPAN));
  const pada = Math.floor((moon % NAK_SPAN) / (NAK_SPAN / 4)) + 1;
  const yogaIdx = Math.floor(yogaAngle(sunrise) / NAK_SPAN);
  const half = Math.floor(elongation(sunrise) / 6) + 1;

  const dayMs = sunset.getTime() - sunrise.getTime();
  const nightMs = nextSunrise.getTime() - sunset.getTime();
  const dayMuhurta = (i: number) => part(sunrise, sunset, 15, i - 1);
  const nightMuhurta = (i: number) => part(sunset, nextSunrise, 15, i - 1);
  const nm = nightMs / 15;

  const names = choghadiyaNames(wd);
  return {
    date,
    place,
    sunrise,
    sunset,
    nextSunrise,
    moonrise: moonCrossing(place, 1, sunrise),
    moonset: moonCrossing(place, -1, sunrise),
    dinamana: dayMs / 60_000,
    ratrimana: nightMs / 60_000,
    vara: { index: wd, ...vara },
    tithi,
    nakshatra: {
      id: nak.id,
      en: nak.name,
      hi: NAK_HI[nak.id - 1] ?? nak.name,
      pada,
      endsAt: nextBoundary(moonSidereal, sunrise, NAK_SPAN),
    },
    yoga: {
      index: yogaIdx + 1,
      ...at(YOGA, yogaIdx),
      endsAt: nextBoundary(yogaAngle, sunrise, NAK_SPAN),
    },
    karana: { ...karanaFor(half), endsAt: nextBoundary(elongation, sunrise, 6) },
    ayanamsa: sunMoon(sunrise).ayanamsa,
    muhurta: {
      brahma: {
        start: new Date(sunrise.getTime() - 2 * nm),
        end: new Date(sunrise.getTime() - nm),
      },
      abhijit: wd === 3 ? null : dayMuhurta(8),
      vijaya: dayMuhurta(11),
      // Drik's Godhuli is close to sunset ± a few minutes; we give the classical 24-minute window
      // around sunset (12 before, 12 after). Not used for scoring.
      godhuliApprox: {
        start: new Date(sunset.getTime() - 12 * 60_000),
        end: new Date(sunset.getTime() + 12 * 60_000),
      },
      nishita: nightMuhurta(8),
    },
    inauspicious: {
      rahuKaal: part(sunrise, sunset, 8, at(RAHU_PART, wd) - 1),
      yamaganda: part(sunrise, sunset, 8, at(YAMAGANDA_PART, wd) - 1),
      gulikaKaal: part(sunrise, sunset, 8, at(GULIKA_PART, wd) - 1),
      durMuhurtam: at(DUR_MUHURTAM, wd).map((i) => (i > 0 ? dayMuhurta(i) : nightMuhurta(-i))),
    },
    choghadiya: {
      day: segments(names.day, sunrise, sunset, [
        [at(VAAR_VELA, wd), "Vaar Vela"],
        [at(KAAL_VELA, wd), "Kaal Vela"],
      ]),
      night: segments(names.night, sunset, nextSunrise, [[at(KAAL_RATRI, wd), "Kaal Ratri"]]),
    },
    hora: {
      day: horas(sunrise, sunset, vara.lord),
      // The 13th hora continues the Chaldean sequence: 12 steps on from the weekday lord.
      night: horas(sunset, nextSunrise, at(CHALDEAN, (CHALDEAN.indexOf(vara.lord) + 12) % 7)),
    },
  };
}

/** Hindi nakshatra names, same order as @repo/astro NAKSHATRAS. */
export const NAK_HI = [
  "अश्विनी",
  "भरणी",
  "कृत्तिका",
  "रोहिणी",
  "मृगशिरा",
  "आर्द्रा",
  "पुनर्वसु",
  "पुष्य",
  "आश्लेषा",
  "मघा",
  "पूर्वा फाल्गुनी",
  "उत्तरा फाल्गुनी",
  "हस्त",
  "चित्रा",
  "स्वाति",
  "विशाखा",
  "अनुराधा",
  "ज्येष्ठा",
  "मूल",
  "पूर्वाषाढ़ा",
  "उत्तराषाढ़ा",
  "श्रवण",
  "धनिष्ठा",
  "शतभिषा",
  "पूर्वा भाद्रपद",
  "उत्तरा भाद्रपद",
  "रेवती",
] as const;
