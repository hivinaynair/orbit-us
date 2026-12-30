import { describe, expect, test } from "bun:test";
import { chart } from "@repo/astro";
import { TAROT } from "@repo/content";
import { dayPanchang } from "@repo/panchang";
import { FINDINGS } from "@repo/research";
import {
  addDays,
  canonicalZone,
  composeDaily,
  computeOrbit,
  countedDays,
  type DailyLens,
  houseFrom,
  milestoneAt,
  nextMilestone,
  orbitDay,
  sunSignId,
  taraOf,
} from "../src";
import { HABITS } from "../src/copy/habits";
import { RESEARCH_NOTES } from "../src/copy/research";
import { nakshatraNature } from "../src/copy/sky";
import { tarotLine } from "../src/copy/tarot";

const IST = "Asia/Kolkata";
const KOCHI = { lat: 9.93, lon: 76.26, tz: IST };

describe("orbit day", () => {
  test("2:59 AM is still yesterday, 3:00 AM is today", () => {
    // 2:59 and 3:00 IST on 10 Dec
    const before = orbitDay(new Date("2026-12-09T21:29:00Z"), [IST]);
    expect(before).toMatchObject({ day: "2026-12-09", late: true, minutesLeft: 1 });
    const after = orbitDay(new Date("2026-12-09T21:30:00Z"), [IST]);
    expect(after).toMatchObject({ day: "2026-12-10", late: false, minutesLeft: 1440 });
  });
  test("a couple in two zones uses the later one, either way round", () => {
    const now = new Date("2026-12-10T05:00:00Z"); // 10:30 AM in Delhi, midnight in New York
    const a = orbitDay(now, [IST, "America/New_York"]);
    const b = orbitDay(now, ["America/New_York", IST]);
    expect(a).toEqual(b);
    expect(a).toMatchObject({ day: "2026-12-09", tz: "America/New_York", late: true });
    expect(a.endsAt.toISOString()).toBe("2026-12-10T08:00:00.000Z");
  });
  test("survives a clock change", () => {
    const d = orbitDay(new Date("2027-03-14T16:00:00Z"), ["America/New_York"]);
    expect(d.day).toBe("2027-03-14");
    expect(d.endsAt.toISOString()).toBe("2027-03-15T07:00:00.000Z");
  });
});

const run = (from: string, n: number) => Array.from({ length: n }, (_, i) => addDays(from, i));

describe("streak", () => {
  test("counts only days both checked in once linked", () => {
    const mine = run("2026-12-01", 5);
    const theirs = ["2026-12-03", "2026-12-05"];
    expect([...countedDays(mine, theirs, "2026-12-01")].sort()).toEqual(theirs);
  });
  test("days before linking count for both, from either side", () => {
    const mine = run("2026-12-01", 3);
    const theirs = ["2026-12-04"];
    const a = countedDays(mine, theirs, "2026-12-04");
    const b = countedDays(theirs, mine, "2026-12-04");
    expect([...a].sort()).toEqual(run("2026-12-01", 3));
    expect([...b].sort()).toEqual([...a].sort());
  });
  test("today is open until it counts", () => {
    const o = computeOrbit(new Set(run("2026-12-01", 3)), "2026-12-04");
    expect(o).toMatchObject({ streak: 3, stars: 3, todayCounts: false, yesterday: "counted" });
    const done = computeOrbit(new Set(run("2026-12-01", 4)), "2026-12-04");
    expect(done).toMatchObject({ streak: 4, stars: 4, todayCounts: true });
  });
  test("two rest days a month bridge gaps, a third breaks the streak but keeps the stars", () => {
    const days = new Set(run("2026-12-01", 5));
    expect(computeOrbit(days, "2026-12-07")).toMatchObject({
      streak: 5,
      yesterday: "rest",
      restDaysLeft: 1,
    });
    expect(computeOrbit(days, "2026-12-08")).toMatchObject({ streak: 5, restDaysLeft: 0 });
    expect(computeOrbit(days, "2026-12-09")).toMatchObject({
      streak: 0,
      stars: 5,
      yesterday: "missed",
    });
  });
  test("rest days reset with the month", () => {
    const days = new Set(run("2026-11-24", 5)); // to 28 Nov; 29, 30 Nov and 1 Dec missed
    expect(computeOrbit(days, "2026-12-02")).toMatchObject({ streak: 5, restDaysLeft: 1 });
  });
  test("nothing yet", () => {
    expect(computeOrbit(new Set(), "2026-12-02")).toEqual({
      streak: 0,
      stars: 0,
      todayCounts: false,
      yesterday: "none",
      restDaysLeft: 2,
    });
  });
  test("milestones", () => {
    expect(nextMilestone(0).days).toBe(7);
    expect(nextMilestone(13)).toEqual({ days: 21, name: "Saptapadi" });
    expect(nextMilestone(21).days).toBe(108);
    expect(nextMilestone(108).days).toBe(216);
    expect(milestoneAt(21)?.name).toBe("Saptapadi");
    expect(milestoneAt(22)).toBeNull();
  });
});

describe("sky", () => {
  test("houses and tara count from the birth sign and star", () => {
    expect(houseFrom(2, 2)).toBe(1);
    expect(houseFrom(6, 2)).toBe(9);
    expect(taraOf(4, 4)).toBe(1);
    expect(taraOf(4, 3)).toBe(9);
    expect(taraOf(13, 4)).toBe(1); // 19th star, third round of nine
  });
  test("every nakshatra has a nature", () => {
    const words = Array.from({ length: 27 }, (_, i) => nakshatraNature(i + 1).word);
    expect(words.filter((w) => w === "mixed")).toHaveLength(2);
  });
});

const natal = (date: string, time: string) => {
  const c = chart({ date, time, tz: IST });
  return {
    moonSignId: c.rashiId,
    nakshatraId: c.nakshatraId,
    sunSignId: sunSignId(date, time, IST),
  };
};
const meera = { name: "Meera", natal: natal("1997-04-11", "06:20") };
const arjun = { name: "Arjun", natal: natal("1995-08-01", "23:15") };
const on = (day: string, lens: DailyLens, flip = false, solo = false) =>
  composeDaily({
    day,
    pairKey: "a:b",
    lens,
    me: flip ? arjun : meera,
    partner: solo ? null : flip ? meera : arjun,
    panchang: dayPanchang(day, KOCHI),
  });
const year = run("2026-12-01", 365);

/** Every string shown, without keys or links. */
const words = (v: unknown): string =>
  typeof v === "string"
    ? v.startsWith("http")
      ? ""
      : `${v}\n`
    : v && typeof v === "object"
      ? Object.values(v).map(words).join("")
      : "";

describe("daily content", () => {
  test("sample charts", () => {
    expect(meera.natal).toMatchObject({ nakshatraId: 4, moonSignId: 2, sunSignId: 1 });
    expect(arjun.natal).toMatchObject({ nakshatraId: 13, moonSignId: 6, sunSignId: 5 });
  });
  test("both partners share the headline, line, habit, question and card", () => {
    for (const day of year.slice(0, 60))
      for (const lens of ["vedic", "western", "health"] as const) {
        const a = on(day, lens);
        const b = on(day, lens, true);
        expect(a.hero.title).toBe(b.hero.title);
        expect(a.line).toBe(b.line);
        expect(a.habit.id).toBe(b.habit.id);
        expect(a.question).toBe(b.question);
        expect(a.tarot).toEqual(b.tarot);
      }
  });
  test("changes every day", () => {
    for (const lens of ["vedic", "western", "health"] as const)
      for (let i = 1; i < 120; i++) {
        const a = on(year[i - 1] as string, lens);
        const b = on(year[i] as string, lens);
        for (const k of [0, 1, 2]) expect(a.cards[k]?.body).not.toBe(b.cards[k]?.body);
        expect(a.habit.id).not.toBe(b.habit.id);
        expect(a.reading.sections[0]?.body).not.toBe(b.reading.sections[0]?.body);
      }
  });
  test("health lens never mentions astrology; solo never mentions a partner", () => {
    const astro = /moon|nakshatra|tithi|\bstar\b|house from|tarot|sign\b|chart/i;
    for (const day of year.slice(0, 60)) {
      const { tarot: _t, ...h } = on(day, "health");
      expect(words(h)).not.toMatch(astro);
      const s = on(day, "vedic", false, true);
      expect(
        JSON.stringify({
          hero: s.hero,
          cards: s.cards,
          reading: s.reading.sections,
          habit: s.habit.body + s.habit.title,
        }),
      ).not.toMatch(/\{P\}|Arjun|you two|partner|each other/i);
    }
  });
  test("no unfilled names, no pronoun guesses, no harsh forecasts", () => {
    for (const day of year.slice(0, 120))
      for (const lens of ["vedic", "western", "health"] as const) {
        const all = words(on(day, lens));
        expect(all).not.toContain("{P}");
        expect(all).not.toContain("undefined");
        expect(all).not.toMatch(/\b(he|she|his|her|him)\b/i);
        expect(all).not.toMatch(/\b(danger|death|divorce|unlucky|inauspicious|MBTI)\b/i);
      }
  });
  test("research copy cites real rows", () => {
    const ids = new Set(FINDINGS.map((f) => f.id));
    for (const x of [...RESEARCH_NOTES, ...HABITS]) expect(ids.has(x.findingId)).toBe(true);
  });
  test("every tarot card has modern copy", () => {
    for (const c of TAROT) expect(tarotLine(c.id).length).toBeGreaterThan(30);
  });
  test("hero body stays short", () => {
    for (const day of year.slice(0, 60))
      expect(on(day, "vedic").hero.body.length).toBeLessThan(150);
  });
});

test("old zone names from browsers map to the current ones", () => {
  expect(canonicalZone("Asia/Calcutta")).toBe("Asia/Kolkata");
  expect(canonicalZone("Europe/London")).toBe("Europe/London");
});
