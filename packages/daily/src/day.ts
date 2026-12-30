import { localToUtc } from "@repo/astro";
import { tzOffsetMinutes } from "@repo/panchang";
import { addDays } from "./dates";

/** The orbit day ends at 3 AM local, so a late check-in still counts for "today". */
export const DAY_END_HOUR = 3;

export interface OrbitDay {
  /** Civil date the orbit belongs to, YYYY-MM-DD. */
  day: string;
  /** Zone the day is counted in: the later one when a couple is in two zones. */
  tz: string;
  endsAt: Date;
  /** Minutes until the day closes. */
  minutesLeft: number;
  /** Between midnight and 3 AM. */
  late: boolean;
}

export function localDate(at: Date, tz: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(at);
}

/** The zone whose clock is furthest behind, where 3 AM comes last. */
export function laterZone(now: Date, zones: readonly string[]): string {
  return zones.reduce((a, b) => (tzOffsetMinutes(now, b) < tzOffsetMinutes(now, a) ? b : a));
}

export function orbitDay(now: Date, zones: readonly [string, ...string[]]): OrbitDay {
  const tz = laterZone(now, zones);
  const civil = localDate(now, tz);
  const cutoff = localToUtc(civil, `0${DAY_END_HOUR}:00`, tz);
  const late = now < cutoff;
  const day = late ? addDays(civil, -1) : civil;
  const endsAt = late ? cutoff : localToUtc(addDays(civil, 1), `0${DAY_END_HOUR}:00`, tz);
  return {
    day,
    tz,
    endsAt,
    minutesLeft: Math.max(0, Math.ceil((endsAt.getTime() - now.getTime()) / 60_000)),
    late,
  };
}
