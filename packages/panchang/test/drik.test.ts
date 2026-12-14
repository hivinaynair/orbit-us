import { describe, expect, test } from "bun:test";
import { type DayPanchang, dayPanchang, type Window } from "../src";
import ref from "./fixtures/drik.json";

/** Drik rounds to the minute; our sunrise differs by < 40 s. Allow 90 s on any instant. */
const TOL_S = 90;
/** Moon-based end times also depend on the Moon theory (~1 arcmin ≈ 2 min of Moon motion). */
const TOL_END_S = 180;

const secs = (a: Date, iso: string) => Math.abs(a.getTime() - Date.parse(iso)) / 1000;
const near = (a: Date | null | undefined, iso: string | null, tol = TOL_S) => {
  if (iso === null) return;
  expect(a).toBeTruthy();
  const d = secs(a as Date, iso);
  if (d > tol) throw new Error(`${a?.toISOString()} vs ${iso}: ${d}s`);
};
const nearWin = (w: Window | null | undefined, exp: (string | null)[] | null) => {
  if (exp === null) {
    expect(w).toBeNull();
    return;
  }
  near(w?.start, exp[0] ?? null);
  near(w?.end, exp[1] ?? null);
};

/** Drik spells a few names differently from our tables. */
const ALIAS: Record<string, string> = { Dhanishtha: "Dhanishta", Garaja: "Gara" };
const norm = (s: string) => ALIAS[s] ?? s;

const cache = new Map<string, DayPanchang>();
function get(r: { date: string; lat: number; lon: number; tz: string }) {
  const key = `${r.date}|${r.lat}`;
  let p = cache.get(key);
  if (!p) {
    const v = dayPanchang(r.date, { lat: r.lat, lon: r.lon, tz: r.tz });
    if (!v) throw new Error("no sunrise");
    p = v;
    cache.set(key, p);
  }
  return p;
}

describe.each(ref.days)("Drik Panchang $city $date", (r) => {
  test("sunrise, sunset, moonrise, moonset", () => {
    const p = get(r);
    near(p.sunrise, r.sunrise);
    near(p.sunset, r.sunset);
    near(p.moonrise, r.moonrise, 120);
    near(p.moonset, r.moonset, 120);
  });
  test("weekday and paksha", () => {
    const p = get(r);
    expect(p.vara.en).toBe(r.weekday);
    expect(p.tithi.paksha.en).toBe(r.paksha);
  });
  test("tithi, nakshatra, yoga, karana at sunrise and their end times", () => {
    const p = get(r);
    expect(p.tithi.en).toBe(r.tithi.name);
    expect(p.nakshatra.en).toBe(norm(r.nakshatra.name));
    expect(p.yoga.en).toBe(r.yoga.name);
    expect(p.karana.en).toBe(norm(r.karana.name));
    near(p.tithi.endsAt, r.tithi.end, TOL_END_S);
    near(p.nakshatra.endsAt, r.nakshatra.end, TOL_END_S);
    near(p.yoga.endsAt, r.yoga.end, TOL_END_S);
    near(p.karana.endsAt, r.karana.end, TOL_END_S);
  });
  test("Rahu Kaal, Yamaganda, Gulika, Dur Muhurtam", () => {
    const p = get(r);
    nearWin(p.inauspicious.rahuKaal, r.rahu);
    nearWin(p.inauspicious.yamaganda, r.yamaganda);
    nearWin(p.inauspicious.gulikaKaal, r.gulika);
    expect(p.inauspicious.durMuhurtam.length).toBe(r.durmuhurtam.length);
    r.durmuhurtam.forEach((w, i) => {
      nearWin(p.inauspicious.durMuhurtam[i], w);
    });
  });
  test("Brahma, Abhijit, Vijaya, Nishita muhurtas", () => {
    const p = get(r);
    nearWin(p.muhurta.brahma, r.brahma);
    nearWin(p.muhurta.abhijit, r.abhijit);
    nearWin(p.muhurta.vijaya, r.vijaya);
    nearWin(p.muhurta.nishita, r.nishita);
  });
  test("Lahiri ayanamsa within 25 arcsec of Drik", () => {
    // Ours is Swiss Ephemeris SE_SIDM_LAHIRI (from @repo/astro). Drik prints a value a constant
    // 24.4" (0.00677°) higher on every date checked, i.e. a different Lahiri epoch constant.
    // 24" of Moon is ~50 s of time, well inside the end-time tolerance.
    expect(Math.abs(get(r).ayanamsa - r.lahiri)).toBeLessThan(0.007);
  });
});

describe.each(ref.choghadiya)("Drik choghadiya $city $date", (r) => {
  const ALIAS_C: Record<string, string> = {
    Amrita: "Amrit",
    Kala: "Kaal",
    Shubha: "Shubh",
    Roga: "Rog",
    Udvega: "Udveg",
    Chara: "Char",
    Labha: "Labh",
  };
  test("all 16 segments: names, times and velas", () => {
    const p = get(r);
    for (const half of ["day", "night"] as const) {
      r[half].forEach((s, i) => {
        const ours = p.choghadiya[half][i];
        expect(ours?.name as string).toBe(ALIAS_C[s.name] ?? s.name);
        near(ours?.start, s.start);
        near(ours?.end, s.end);
        expect(ours?.vela).toBe(("vela" in s ? s.vela : undefined) as never);
      });
    }
  });
});

describe.each(ref.hora)("Drik hora $city $date", (r) => {
  test("all 24 horas: lords and times", () => {
    const p = get(r);
    for (const half of ["day", "night"] as const) {
      r[half].forEach((h, i) => {
        const ours = p.hora[half][i];
        expect(ours?.lord).toBe(h.name as never);
        near(ours?.start, h.start);
        near(ours?.end, h.end);
      });
    }
  });
});
