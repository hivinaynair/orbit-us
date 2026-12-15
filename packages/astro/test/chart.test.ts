import { describe, expect, test } from "bun:test";
import { chart, lahiri, manglik, unknownTimeOptions } from "../src";
import ref from "./fixtures/charts.json";

// Fixtures come from orbitus-research/scripts/kundli.py (Python astronomy-engine + Lahiri),
// which matches Swiss Ephemeris Lahiri within 0.3″.

describe("lahiri", () => {
  test("matches Swiss Ephemeris within 1 arcsecond", () => {
    // JD(TT) of 2025-01-01 and 2026-01-01 0h UT, refs 24°12′23″ and 24°13′13″.
    const cases: [number, number][] = [
      [2460676.5 + 69.2 / 86400, 24 + 12 / 60 + 23 / 3600],
      [2461041.5 + 69.2 / 86400, 24 + 13 / 60 + 13 / 3600],
    ];
    for (const [jd, deg] of cases) expect(Math.abs(lahiri(jd) - deg) * 3600).toBeLessThan(1);
  });
});

describe("chart matches the research engine", () => {
  for (const { input, chart: want } of ref.charts) {
    test(`${input.date} ${input.time} ${input.tz}`, () => {
      const got = chart(input);
      expect(got.utc.slice(0, 16)).toBe(want.utc.slice(0, 16));
      expect(got.nakshatra).toBe(want.nakshatra);
      expect(got.pada).toBe(want.pada);
      expect(got.rashi).toBe(want.rashi);
      expect(got.lagna).toBe(want.lagna);
      expect(Math.abs(got.moonSidereal - want.moon_sidereal)).toBeLessThan(0.001);
      expect(Math.abs((got.lagnaSidereal ?? 0) - want.lagna_sidereal)).toBeLessThan(0.002);
      expect(Math.abs(got.marsSidereal - want.mars_sidereal)).toBeLessThan(0.002);
      const m = manglik(got);
      expect(m.level).toBe(want.manglik.level);
      expect(m.cancellations).toEqual(want.manglik.cancellations);
      expect(m.effective).toBe(want.manglik.effective);
    });
  }
});

describe("unknown birth time", () => {
  for (const { date, tz, options } of ref.unknownTime) {
    test(`${date} ${tz}`, () => {
      const got = unknownTimeOptions(date, tz).map((o) => [
        o.nakshatra,
        o.pada,
        o.rashi,
        o.shareOfDay,
      ]);
      expect(got).toEqual(options.map((o) => [o.nakshatra, o.pada, o.rashi, o.share_of_day]));
    });
  }
});
