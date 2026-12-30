import { localToUtc, NAKSHATRAS, SIGNS } from "@repo/astro";
import { tropicalSign } from "@repo/content";
import { type DayPanchang, moonSidereal, sunMoon } from "@repo/panchang";

export type DailyLens = "vedic" | "western" | "health";

/** What the daily engine needs to know about one person's chart. */
export interface NatalPoint {
  /** Sidereal Moon sign, 1 = Mesha. */
  moonSignId: number;
  /** Birth nakshatra, 1 = Ashwini. */
  nakshatraId: number;
  /** Tropical Sun sign, 1 = Aries. */
  sunSignId: number;
}

export interface SkyToday {
  lens: "vedic" | "western";
  /** "Rohini" or "Taurus". */
  moonIn: string;
  moonNakshatraId: number;
  /** Sign the Moon is in, sidereal for Vedic, tropical for Western. */
  moonSignId: number;
  moonSignName: string;
}

/** Whole-sign house of today's Moon, counted from a sign (1 = the same sign). */
export function houseFrom(signId: number, moonSignId: number): number {
  return ((moonSignId - signId + 12) % 12) + 1;
}

/** Tara: today's star counted from the birth star, in nines (1 = Janma … 9 = Parama Mitra). */
export function taraOf(birthNakshatraId: number, moonNakshatraId: number): number {
  return (((moonNakshatraId - birthNakshatraId + 27) % 27) % 9) + 1;
}

export function skyToday(p: DayPanchang, lens: "vedic" | "western"): SkyToday {
  const sidereal = moonSidereal(p.sunrise);
  const vedicSign = Math.floor(sidereal / 30) + 1;
  const tropical = tropicalSign(sunMoon(p.sunrise).moon);
  const nak = p.nakshatra.en;
  return {
    lens,
    moonIn: lens === "vedic" ? nak : tropical.name,
    moonNakshatraId: p.nakshatra.id,
    moonSignId: lens === "vedic" ? vedicSign : tropical.id,
    moonSignName: lens === "vedic" ? (SIGNS[vedicSign - 1]?.rashi ?? "") : tropical.name,
  };
}

/** Tropical Sun sign from a birth date; noon stands in when the time is unknown. */
export function sunSignId(date: string, time: string | null, tz: string): number {
  return tropicalSign(sunMoon(localToUtc(date, time ?? "12:00", tz)).sun).id;
}

export const nakshatraName = (id: number) => NAKSHATRAS[id - 1]?.name ?? "";
