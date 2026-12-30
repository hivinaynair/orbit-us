import "server-only";
import { chart, unknownTimeOptions } from "@repo/astro";
import {
  addDays,
  citationFor,
  composeDaily,
  computeOrbit,
  countedDays,
  type DailyLens,
  localDate,
  type NatalPoint,
  nakshatraName,
  nextMilestone,
  orbitDay,
  panchangLine,
  sunSignId,
  tithiName,
  tomorrowLine,
} from "@repo/daily";
import { db } from "@repo/db";
import { dailyEntry, guestPartner, type Lenses, profile, user } from "@repo/db/schema";
import { type DayPanchang, dayPanchang, talkWindows, type Window } from "@repo/panchang";
import { searchPlaces } from "@repo/places";
import { and, eq, isNotNull } from "drizzle-orm";
import { cache } from "react";
import { canEmail, emailEnabled } from "@/lib/auth/email";
import { linkedPartner } from "@/lib/invites";
import { findPlace, type Place } from "@/lib/onboarding/place-lookup";
import { APPROX_TIME_OPTIONS } from "@/lib/onboarding/places";
import { personFromRow, quickMatch } from "@/lib/onboarding/quick-match";
import type { PanchangCard, Steps, TodayData } from "./types";

const DEFAULT_TZ = "Asia/Kolkata";
export const REMINDER_HOUR = 20;

type Profile = typeof profile.$inferSelect;
type Entry = typeof dailyEntry.$inferSelect;
type BirthRow = Pick<Profile, "birthDate" | "birthTime" | "birthTimeWindow" | "birthPlaceId">;

/** The lens that leads: Vedic, then Western; health-only people never see astrology. */
export function leadLens(lenses: Lenses): DailyLens {
  return lenses.vedic ? "vedic" : lenses.western ? "western" : "health";
}

const zoneOf = (p: Profile | null) => p?.timezone ?? p?.birthTimezone ?? DEFAULT_TZ;

/** Who is in this orbit, which day it is, and how the streak stands. Shared by layout and pages. */
export const loadOrbit = cache(async (userId: string, nowMs?: number) => {
  const now = new Date(nowMs ?? Date.now());
  const [[me], [guest], link] = await Promise.all([
    db.select().from(profile).where(eq(profile.userId, userId)),
    db.select().from(guestPartner).where(eq(guestPartner.ownerUserId, userId)),
    linkedPartner(userId),
  ]);
  const them = link
    ? ((await db.select().from(profile).where(eq(profile.userId, link.id)))[0] ?? null)
    : null;
  const today = link
    ? orbitDay(now, [zoneOf(me ?? null), zoneOf(them)])
    : orbitDay(now, [zoneOf(me ?? null)]);

  const checkIns = (id: string) =>
    db
      .select({ day: dailyEntry.day })
      .from(dailyEntry)
      .where(and(eq(dailyEntry.userId, id), isNotNull(dailyEntry.checkInAt)))
      .then((rows) => rows.map((r) => r.day));
  const [mine, theirs] = await Promise.all([checkIns(userId), link ? checkIns(link.id) : null]);
  const linkedOn = link ? orbitDay(link.since, [today.tz]).day : null;
  const orbit = computeOrbit(countedDays(mine, theirs, linkedOn), today.day);
  return { now, me: me ?? null, guest: guest ?? null, link, them, today, orbit };
});

/** Most likely Moon, nakshatra and Sun sign from birth details. */
function natalPoint(row: BirthRow): { point: NatalPoint; certain: boolean } | null {
  if (!row.birthDate) return null;
  const place = findPlace(row.birthPlaceId);
  const tz = place?.timezone ?? DEFAULT_TZ;
  const time = row.birthTime?.slice(0, 5) ?? null;
  const sun = sunSignId(row.birthDate, time, tz);
  if (time) {
    const c = chart({ date: row.birthDate, time, tz });
    return {
      point: { moonSignId: c.rashiId, nakshatraId: c.nakshatraId, sunSignId: sun },
      certain: true,
    };
  }
  const minutes = (s: string) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3, 5));
  const window =
    APPROX_TIME_OPTIONS.find((w) => w.id === row.birthTimeWindow) ?? APPROX_TIME_OPTIONS.at(-1);
  const options = unknownTimeOptions(
    row.birthDate,
    tz,
    minutes(window?.start ?? "00:00"),
    minutes(window?.end ?? "24:00"),
  );
  const top = options.reduce((a, b) => (b.shareOfDay > a.shareOfDay ? b : a));
  return {
    point: { moonSignId: top.rashiId, nakshatraId: top.nakshatraId, sunSignId: sun },
    certain: options.every((o) => o.nakshatraId === top.nakshatraId),
  };
}

/** Where to take sunrise from: the place they chose, else birth place, else the zone's main city. */
function dayPlace(me: Profile | null, tz: string): { place: Place; chosen: boolean } | null {
  const home = findPlace(me?.homePlaceId);
  if (home) return { place: home, chosen: true };
  const birth = findPlace(me?.birthPlaceId);
  if (birth?.timezone === tz) return { place: birth, chosen: false };
  const city = tz === DEFAULT_TZ ? "New Delhi" : (tz.split("/").at(-1) ?? "").replaceAll("_", " ");
  const hit = searchPlaces(city, 5).find((p) => p.timezone === tz);
  return hit ? { place: hit, chosen: false } : null;
}

const clock = (d: Date, tz: string) =>
  new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: tz })
    .format(d)
    .replace(/\s/g, " ");

/** "7:30 to 9:00 PM", or "11:30 AM to 1:00 PM" when the half changes. */
function span(w: Window, tz: string): string {
  const [a, b] = [clock(w.start, tz), clock(w.end, tz)];
  return a.slice(-2) === b.slice(-2) ? `${a.slice(0, -3)} to ${b}` : `${a} to ${b}`;
}

const FIVE_MIN = 5 * 60_000;
const roundWindow = (w: Window): Window => ({
  start: new Date(Math.ceil(w.start.getTime() / FIVE_MIN) * FIVE_MIN),
  end: new Date(Math.floor(w.end.getTime() / FIVE_MIN) * FIVE_MIN),
});

/** A good window to talk. Vedic uses Choghadiya; otherwise fed, rested and home a while. */
function goodTime(p: DayPanchang, lens: DailyLens, now: Date): TodayData["talk"] {
  const tz = p.place.tz;
  const weekday = p.vara.index >= 1 && p.vara.index <= 5;
  const base = { wake: "07:00", bed: "23:00" };
  const routine = { ...base, meals: ["13:00", "20:30"], ...(weekday && { homeFrom: "18:30" }) };
  const at = (h: string) => new Date(p.sunrise.getTime() + hoursAfterSunrise(p, h) * 3600_000);
  const work = weekday ? [{ start: at("09:00"), end: at("18:30") }] : [];
  // Prefer a slot outside work hours and hungry hours; relax only when the day has none.
  const tries = [{ ...routine, busy: work }, { ...base, busy: work }, base];
  for (const who of tries) {
    const [best] = talkWindows(p, {
      lens: lens === "vedic" ? "astrology" : "health",
      a: who,
      b: who,
    });
    if (!best) continue;
    const end = new Date(Math.min(best.end.getTime(), best.start.getTime() + 90 * 60_000));
    if (end <= now) return null;
    const time = span(roundWindow({ start: best.start, end }), tz);
    return lens === "vedic"
      ? {
          label: "Tradition",
          time,
          note: `Avoid Rahu Kaal, ${span(p.inauspicious.rahuKaal, tz)}`,
        }
      : {
          label: "Research-backed",
          time,
          note: "After a meal and well before bed, talks tend to go better.",
          citation: `${citationFor("glucose-aggression").citation}; ${citationFor("sleep-conflict").citation}`,
        };
  }
  return null;
}

function hoursAfterSunrise(p: DayPanchang, hhmm: string): number {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  const [sh = 0, sm = 0] = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: p.place.tz,
  })
    .format(p.sunrise)
    .split(":")
    .map(Number);
  return h + m / 60 - (sh + sm / 60);
}

function panchangCard(p: DayPanchang): PanchangCard {
  const tz = p.place.tz;
  const until = (d: Date) => {
    const later = localDate(d, tz) !== p.date;
    const day = new Intl.DateTimeFormat("en-IN", { weekday: "short", timeZone: tz }).format(d);
    return `until ${clock(d, tz)}${later ? ` ${day}` : ""}`;
  };
  return {
    weekday: p.vara.en,
    line: panchangLine(p),
    rows: [
      { name: "Tithi", value: tithiName(p), until: until(p.tithi.endsAt) },
      { name: "Nakshatra", value: p.nakshatra.en, until: until(p.nakshatra.endsAt) },
      { name: "Yoga", value: p.yoga.en, until: until(p.yoga.endsAt) },
    ],
    sunrise: clock(p.sunrise, tz),
    sunset: clock(p.sunset, tz),
    rahuKaal: span(p.inauspicious.rahuKaal, tz),
  };
}

export const stepsOf = (e: Entry | undefined): Steps => ({
  read: Boolean(e?.readAt),
  habit: Boolean(e?.habitAt),
  checkIn: Boolean(e?.checkInAt),
  card: Boolean(e?.cardAt),
});

/** The full daily screen for one person. `lens` overrides the lead lens on the reading page. */
export const loadToday = cache(
  async (userId: string, lensOverride?: DailyLens, nowMs?: number): Promise<TodayData> => {
    const { now, me, guest, link, them, today, orbit } = await loadOrbit(userId, nowMs);
    const entryFor = (id: string) =>
      db
        .select()
        .from(dailyEntry)
        .where(and(eq(dailyEntry.userId, id), eq(dailyEntry.day, today.day)))
        .then((rows) => rows[0]);
    const [mine, theirs, account] = await Promise.all([
      entryFor(userId),
      link ? entryFor(link.id) : undefined,
      db
        .select({ email: user.email })
        .from(user)
        .where(eq(user.id, userId))
        .then((r) => r[0]),
    ]);

    const lenses = me?.lenses ?? { vedic: true, western: false, health: true };
    const lens = lensOverride ?? leadLens(lenses);
    const partnerRow = link ? them : guest;
    const partnerName = link ? them?.firstName?.trim() || "Your partner" : guest?.nickname.trim();
    const myNatal = me ? natalPoint(me) : null;
    const theirNatal = partnerRow ? natalPoint(partnerRow) : null;
    const pairKey = link ? [userId, link.id].sort().join(":") : `${userId}:${guest?.id ?? "solo"}`;

    const spot = dayPlace(me, me?.timezone ?? me?.birthTimezone ?? DEFAULT_TZ);
    const at = spot && { lat: spot.place.lat, lon: spot.place.lon, tz: spot.place.timezone };
    const panchang = at ? dayPanchang(today.day, at) : null;
    const next = at ? dayPanchang(addDays(today.day, 1), at) : null;

    const daily = composeDaily({
      day: today.day,
      pairKey,
      lens,
      me: { name: me?.firstName?.trim() || "you", natal: myNatal?.point ?? null },
      partner: partnerName ? { name: partnerName, natal: theirNatal?.point ?? null } : null,
      panchang,
      habitSwaps: mine?.habitSwaps ?? 0,
    });

    const a = me ? personFromRow({ ...me, name: me.firstName }) : null;
    const b = partnerRow ? personFromRow({ ...partnerRow, name: partnerName ?? "" }) : null;
    const match = a && b && lenses.vedic ? quickMatch(a, b) : null;
    const nakEnds = panchang?.nakshatra.endsAt;
    const steps = stepsOf(mine);
    const remindBy = panchang
      ? new Date(
          panchang.sunrise.getTime() +
            hoursAfterSunrise(panchang, `${REMINDER_HOUR}:00`) * 3600_000,
        )
      : null;

    return {
      day: today.day,
      dateLabel: new Intl.DateTimeFormat("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        timeZone: "UTC",
      })
        .format(new Date(`${today.day}T00:00:00Z`))
        .replace(",", ""),
      me: me?.firstName?.trim() || "you",
      partner: partnerName ? { name: partnerName, kind: link ? "linked" : "guest" } : null,
      lens: daily.lens,
      lenses,
      daily,
      steps,
      mine: {
        mood: mine?.mood ?? null,
        tags: mine?.tags ?? [],
        note: mine?.note ?? "",
        answer: mine?.answer ?? "",
        nudged: Boolean(mine?.nudgedAt),
        reminded: Boolean(mine?.remindAt),
      },
      theirs: link
        ? {
            done: Object.values(stepsOf(theirs)).filter(Boolean).length,
            checkedIn: Boolean(theirs?.checkInAt),
            mood: them?.shareMood ? (theirs?.mood ?? null) : null,
            nudgedMe: Boolean(theirs?.nudgedAt),
          }
        : null,
      theirAnswer: mine?.answer && theirs?.answer ? theirs.answer : null,
      orbit: { ...orbit, next: nextMilestone(orbit.stars) },
      hideStreaks: me?.hideStreaks ?? false,
      shareMood: me?.shareMood ?? false,
      minutesLeft: today.late ? today.minutesLeft : null,
      quiet: mine?.mood === "low" || mine?.mood === "meh",
      talk: panchang ? goodTime(panchang, lens, now) : null,
      place: spot ? { label: spot.place.city, chosen: spot.chosen } : null,
      panchang: panchang && lens === "vedic" ? panchangCard(panchang) : null,
      tomorrow:
        next && daily.lens !== "health"
          ? tomorrowLine(next, daily.lens)
          : "Rest well. A new note is waiting for you in the morning.",
      moonLeavesAt:
        panchang && nakEnds && nakEnds > now && nakEnds < panchang.nextSunrise
          ? clock(nakEnds, panchang.place.tz)
          : null,
      match: match ? { score: match.score, total: match.total } : null,
      setup: { birthTime: Boolean(me?.birthTime), partner: Boolean(partnerName) },
      canRemind:
        emailEnabled && Boolean(account && canEmail(account.email) && remindBy && now < remindBy),
      stars:
        lenses.vedic && myNatal?.certain && theirNatal?.certain
          ? [nakshatraName(myNatal.point.nakshatraId), nakshatraName(theirNatal.point.nakshatraId)]
          : null,
      timezone: me?.timezone ?? null,
    };
  },
);
