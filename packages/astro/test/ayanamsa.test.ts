import { expect, test } from "bun:test";
import { type Ayanamsa, ayanamsa } from "../src/ayanamsa";

const dms = (d: number, m: number, s: number) => d + m / 60 + s / 3600;
// 1 Jan 00:00 UT; TT-UT ~ 69 s, negligible at arc-second level for precession.
const JD_2025 = 2460676.5;
const JD_2026 = 2461041.5;

/** Published values (vastuguruji.com ayanamsa table, which matches Swiss Ephemeris output). */
const REF: [Ayanamsa, number, number][] = [
  ["lahiri", JD_2025, dms(24, 12, 23)],
  ["lahiri", JD_2026, dms(24, 13, 13)],
  ["kp", JD_2025, dms(24, 6, 34)],
  ["kp", JD_2026, dms(24, 7, 24)],
  ["raman", JD_2025, dms(22, 45, 36)],
  ["raman", JD_2026, dms(22, 46, 26)],
  ["fagan_bradley", JD_2025, dms(25, 5, 22)],
];

test.each(REF)("%s at JD %d matches the published value within 2 arcsec", (kind, jd, ref) => {
  expect(Math.abs(ayanamsa(kind, jd) - ref) * 3600).toBeLessThan(2);
});

test("ordering Raman < KP < Lahiri < Fagan-Bradley holds from 1900 to 2100", () => {
  for (let jd = 2415020.5; jd < 2488070; jd += 3650) {
    const r = ayanamsa("raman", jd);
    const k = ayanamsa("kp", jd);
    const l = ayanamsa("lahiri", jd);
    const f = ayanamsa("fagan_bradley", jd);
    expect(r < k && k < l && l < f).toBe(true);
  }
});

test("all grow about 50.29 arcsec a year", () => {
  for (const k of ["lahiri", "raman", "kp", "fagan_bradley"] as const) {
    const rate = (ayanamsa(k, JD_2026) - ayanamsa(k, JD_2025)) * 3600;
    expect(rate).toBeGreaterThan(50.1);
    expect(rate).toBeLessThan(50.5);
  }
});
