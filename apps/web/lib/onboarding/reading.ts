import "server-only";
import {
  type Chart,
  chart,
  manglik,
  SIGNS,
  type TimeOption,
  unknownTimeOptions,
} from "@repo/astro";
import { APPROX_TIME_OPTIONS, MOCK_PLACES } from "./places";

/** Without a place we assume Indian time; most of our people were born in India. */
const DEFAULT_TZ = "Asia/Kolkata";

/** A short, warm line per Moon sign for the first reading (sidereal Moon). */
const MOON_LINES: Record<number, string> = {
  1: "Quick to start, quick to forgive. You feel close through doing things together.",
  2: "Steady, warm, and fond of small comforts. Routine feels like love to you.",
  3: "Curious and chatty. Good conversation is how you feel close.",
  4: "Caring and protective. Home and family sit at the centre of your mood.",
  5: "Generous and proud. You glow when the people you love notice you.",
  6: "Thoughtful and helpful. You show love through small, practical care.",
  7: "Fair-minded and gentle. Harmony at home matters a lot to you.",
  8: "Deep and loyal. You trust slowly, then completely.",
  9: "Hopeful and open. You need room to grow, and someone to grow with.",
  10: "Patient and dependable. You build closeness one promise at a time.",
  11: "Independent and kind. Friendship is the root of your love.",
  12: "Soft-hearted and intuitive. You feel what others feel, sometimes before they do.",
};

export interface ReadingInput {
  firstName: string | null;
  birthDate: string;
  birthTime: string | null;
  birthTimeWindow: string | null;
  birthPlaceId: string | null;
}

export interface MoonOption {
  nakshatra: string;
  pada: number;
  rashi: string;
  sign: string;
  share: number;
}

export interface Reading {
  firstName: string;
  birthDate: string;
  placeLabel: string | null;
  tzAssumed: boolean;
  /** Exact time given: one Moon position. */
  exact: boolean;
  /** Moon signs that fit (one unless the Moon changed sign in the unknown-time window). */
  moonSigns: { rashi: string; sign: string }[];
  /** Nakshatra possibilities, most likely first. One entry when exact or unambiguous. */
  nakshatras: { name: string; share: number }[];
  pada: number | null;
  lagna: { rashi: string; sign: string } | null;
  manglik: "none" | "mild" | "strong" | "cancelled" | null;
  line: string;
}

const signOf = (rashi: string) => SIGNS.find((s) => s.rashi === rashi)?.western ?? rashi;

function minutes(hhmm: string): number {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** Turn saved birth details into a first reading with real Moon, nakshatra and (when known) Lagna. */
export function computeReading(input: ReadingInput): Reading {
  const place = MOCK_PLACES.find((p) => p.id === input.birthPlaceId) ?? null;
  const tz = place?.timezone ?? DEFAULT_TZ;
  const base = {
    firstName: input.firstName ?? "",
    birthDate: input.birthDate,
    placeLabel: place?.fullLabel ?? null,
    tzAssumed: !place,
  };

  if (input.birthTime) {
    const c: Chart = chart({
      date: input.birthDate,
      time: input.birthTime.slice(0, 5),
      tz,
      lat: place?.lat,
      lon: place?.lon,
    });
    const m = manglik(c);
    return {
      ...base,
      exact: true,
      moonSigns: [{ rashi: c.rashi, sign: signOf(c.rashi) }],
      nakshatras: [{ name: c.nakshatra, share: 1 }],
      pada: c.pada,
      lagna: c.lagna ? { rashi: c.lagna, sign: signOf(c.lagna) } : null,
      manglik: m.level === "none" ? "none" : m.effective ? m.level : "cancelled",
      line: MOON_LINES[c.rashiId] ?? "",
    };
  }

  const window =
    APPROX_TIME_OPTIONS.find((w) => w.id === input.birthTimeWindow) ?? APPROX_TIME_OPTIONS.at(-1);
  const options: TimeOption[] = unknownTimeOptions(
    input.birthDate,
    tz,
    minutes(window?.start ?? "00:00"),
    minutes(window?.end ?? "24:00"),
  );
  const byNak = new Map<string, number>();
  const bySign = new Map<string, number>();
  let topRashiId = options[0]?.rashiId ?? 1;
  let topShare = 0;
  for (const o of options) {
    byNak.set(o.nakshatra, (byNak.get(o.nakshatra) ?? 0) + o.shareOfDay);
    bySign.set(o.rashi, (bySign.get(o.rashi) ?? 0) + o.shareOfDay);
    if (o.shareOfDay > topShare) {
      topShare = o.shareOfDay;
      topRashiId = o.rashiId;
    }
  }
  const nakshatras = [...byNak.entries()]
    .map(([name, share]) => ({ name, share: Math.round(share * 100) / 100 }))
    .sort((a, b) => b.share - a.share);
  const moonSigns = [...bySign.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([rashi]) => ({ rashi, sign: signOf(rashi) }));
  return {
    ...base,
    exact: false,
    moonSigns,
    nakshatras,
    pada: nakshatras.length === 1 && options.length === 1 ? (options[0]?.pada ?? null) : null,
    lagna: null,
    manglik: null,
    line: MOON_LINES[topRashiId] ?? "",
  };
}
