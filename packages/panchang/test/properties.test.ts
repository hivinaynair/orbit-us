import { describe, expect, test } from "bun:test";
import {
  CHALDEAN,
  CHOGHADIYA,
  choghadiyaNames,
  DUR_MUHURTAM,
  dayPanchang,
  GULIKA_PART,
  KAAL_RATRI,
  KAAL_VELA,
  karanaFor,
  RAHU_PART,
  TITHI,
  talkWindows,
  VAAR_VELA,
  VARA,
  weekdayOf,
  YAMAGANDA_PART,
  YOGA,
} from "../src";

const DELHI = { lat: 28.62137, lon: 77.2148, tz: "Asia/Kolkata" };

describe("tables", () => {
  test("lengths", () => {
    expect(VARA.length).toBe(7);
    expect(TITHI.length).toBe(15);
    expect(YOGA.length).toBe(27);
    expect(CHALDEAN.length).toBe(7);
    for (const t of [RAHU_PART, YAMAGANDA_PART, GULIKA_PART, VAAR_VELA, KAAL_VELA, KAAL_RATRI])
      expect(t.length).toBe(7);
    expect(DUR_MUHURTAM.length).toBe(7);
  });
  test("Rahu, Yamaganda and Gulika never share a slot on the same weekday", () => {
    for (let d = 0; d < 7; d++)
      expect(new Set([RAHU_PART[d], YAMAGANDA_PART[d], GULIKA_PART[d]]).size).toBe(3);
  });
  test("karana cycle: 1 Kimstughna, 2..57 seven movable x8, 58-60 fixed", () => {
    expect(karanaFor(1).en).toBe("Kimstughna");
    expect(karanaFor(2).en).toBe("Bava");
    expect(karanaFor(8).en).toBe("Vishti");
    expect(karanaFor(57).en).toBe("Vishti");
    expect(karanaFor(58).en).toBe("Shakuni");
    expect(karanaFor(59).en).toBe("Chatushpada");
    expect(karanaFor(60).en).toBe("Naga");
    const vishti = Array.from({ length: 60 }, (_, i) => karanaFor(i + 1).en).filter(
      (k) => k === "Vishti",
    );
    expect(vishti.length).toBe(8);
  });
  test("choghadiya: day starts and ends with the weekday lord", () => {
    for (let d = 0; d < 7; d++) {
      const { day, night } = choghadiyaNames(d);
      expect(CHOGHADIYA[day[0] as keyof typeof CHOGHADIYA].lord).toBe(VARA[d]?.lord as never);
      expect(day[7]).toBe(day[0] as never);
      expect(night[7]).toBe(night[0] as never);
      expect(new Set(day.slice(0, 7)).size).toBe(7);
      expect(new Set(night.slice(0, 7)).size).toBe(7);
    }
  });
  test("vela rules: Kaal Vela sits on a Kaal segment, Kaal Ratri on a Labh night segment", () => {
    for (let d = 0; d < 7; d++) {
      const { day, night } = choghadiyaNames(d);
      expect(day[(KAAL_VELA[d] ?? 0) - 1]).toBe("Kaal");
      expect(night[(KAAL_RATRI[d] ?? 0) - 1]).toBe("Labh");
    }
  });
  test("weekdayOf ignores the host time zone", () => {
    expect(weekdayOf("2026-12-14")).toBe(1);
    expect(weekdayOf("2000-01-01")).toBe(6);
    expect(weekdayOf("1947-08-15")).toBe(5);
  });
});

describe("a full year in Delhi", () => {
  const days = Array.from({ length: 365 }, (_, i) => {
    const d = new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10);
    const p = dayPanchang(d, DELHI);
    if (!p) throw new Error(d);
    return p;
  });
  test("day length stays between 10h and 14h10m", () => {
    for (const p of days) {
      expect(p.dinamana).toBeGreaterThan(600);
      expect(p.dinamana).toBeLessThan(850);
      expect(p.dinamana + p.ratrimana).toBeCloseTo(1440, -1);
    }
  });
  test("each day's next sunrise is the following day's sunrise", () => {
    for (let i = 0; i + 1 < days.length; i++)
      expect(
        Math.abs((days[i]?.nextSunrise.getTime() ?? 0) - (days[i + 1]?.sunrise.getTime() ?? 0)),
      ).toBeLessThan(1000);
  });
  test("elements end after sunrise and within their maximum length", () => {
    for (const p of days) {
      for (const [e, maxH] of [
        [p.tithi, 27],
        [p.nakshatra, 27],
        [p.yoga, 27],
        [p.karana, 14],
      ] as const) {
        const h = (e.endsAt.getTime() - p.sunrise.getTime()) / 3600_000;
        expect(h).toBeGreaterThan(0);
        expect(h).toBeLessThan(maxH);
      }
    }
  });
  test("segments tile the day and night with no gaps", () => {
    for (const p of days) {
      for (const [list, s, e] of [
        [p.choghadiya.day, p.sunrise, p.sunset],
        [p.choghadiya.night, p.sunset, p.nextSunrise],
        [p.hora.day, p.sunrise, p.sunset],
        [p.hora.night, p.sunset, p.nextSunrise],
      ] as const) {
        expect(list[0]?.start.getTime()).toBe(s.getTime());
        expect(Math.abs((list.at(-1)?.end.getTime() ?? 0) - e.getTime())).toBeLessThan(2);
        for (let i = 1; i < list.length; i++)
          expect(
            Math.abs((list[i]?.start.getTime() ?? 0) - (list[i - 1]?.end.getTime() ?? 0)),
          ).toBeLessThan(2);
      }
    }
  });
  test("hora chain: the hora after the last night hora is the next weekday's lord", () => {
    for (const p of days) {
      const last = p.hora.night[11]?.lord as (typeof CHALDEAN)[number];
      const next = CHALDEAN[(CHALDEAN.indexOf(last) + 1) % 7];
      expect(next).toBe(VARA[(p.vara.index + 1) % 7]?.lord as never);
    }
  });
  test("tithi counts: 30 kinds, Purnima and Amavasya each about 12 times a year", () => {
    const at = new Map<string, number>();
    for (const p of days) at.set(p.tithi.en, (at.get(p.tithi.en) ?? 0) + 1);
    expect(at.get("Purnima")).toBeGreaterThanOrEqual(10);
    expect(at.get("Amavasya")).toBeGreaterThanOrEqual(10);
    expect(at.size).toBe(16);
  });
});

test("polar day: no sunrise in Tromsø at midsummer", () => {
  expect(dayPanchang("2026-06-21", { lat: 69.6496, lon: 18.956, tz: "Europe/Oslo" })).toBeNull();
});

test("DST day in New York still gives 8 day choghadiyas between sunrise and sunset", () => {
  const p = dayPanchang("2026-03-08", { lat: 40.71427, lon: -74.00597, tz: "America/New_York" });
  expect(p?.choghadiya.day.length).toBe(8);
  expect(p?.sunrise.toISOString().slice(0, 10)).toBe("2026-03-08");
});

describe("talk windows", () => {
  const p = dayPanchang("2026-12-14", DELHI);
  if (!p) throw new Error("no day");
  const a = { wake: "07:00", bed: "23:30", meals: ["08:30", "13:30", "20:30"], homeFrom: "18:30" };
  const b = { wake: "06:30", bed: "23:00", meals: ["08:00", "13:00", "20:00"] };

  test("health lens avoids pre-meal hour, after-work buffer and last hour before bed", () => {
    const ws = talkWindows(p, { lens: "health", a, b });
    expect(ws.length).toBeGreaterThan(0);
    const fmt = (d: Date) =>
      d.toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour12: false });
    for (const w of ws) {
      const s = fmt(w.start);
      const e = fmt(w.end);
      expect(e <= "22:00:00" || s >= "23:59").toBe(true); // b sleeps 23:00, minus 60 min
      // nothing inside 19:00-20:00 (meal at 20:00 for b) or 17:30-19:15 (a gets home 18:30)
      expect(!(s < "20:00:00" && e > "19:00:00")).toBe(true);
      expect(!(s < "19:15:00" && e > "17:30:00")).toBe(true);
      expect(w.reasons).not.toContain("tradition");
    }
    expect(ws[0]?.reasons).toContain("after-meal");
  });
  test("astrology lens only uses good choghadiyas outside Rahu Kaal and Dur Muhurtam", () => {
    const ws = talkWindows(p, { lens: "astrology", a, b });
    expect(ws.length).toBeGreaterThan(0);
    for (const w of ws) {
      expect(w.reasons).toContain("tradition");
      for (const bad of [p.inauspicious.rahuKaal, ...p.inauspicious.durMuhurtam])
        expect(w.end <= bad.start || w.start >= bad.end).toBe(true);
    }
  });
});
