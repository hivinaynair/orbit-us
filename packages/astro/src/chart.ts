import * as ae from "astronomy-engine";
import { at, NAK_SPAN, NAKSHATRAS, SIGNS } from "./data";
import { localToUtc } from "./time";

const J2000 = 2451545.0;
const JD_1956 = 2435553.5;
/** Swiss Ephemeris SE_SIDM_LAHIRI: 23°15′00.658″ at 1956-03-21 TT, carried by IAU 2006 precession. */
const AYANAMSA_1956 = 23.250182778 - 0.004660222;

function precessionDeg(jdTt: number): number {
  const t = (jdTt - J2000) / 36525;
  return (5028.796195 * t + 1.1054348 * t ** 2 + 0.00007964 * t ** 3) / 3600;
}

/** Lahiri ayanamsa in degrees for a Julian day (TT). */
export function lahiri(jdTt: number): number {
  return AYANAMSA_1956 + precessionDeg(jdTt) - precessionDeg(JD_1956);
}

const mod360 = (x: number) => ((x % 360) + 360) % 360;

function tropicalLongitude(body: "Moon" | "Mars" | "Venus" | "Jupiter", t: ae.AstroTime): number {
  if (body === "Moon") return ae.EclipticGeoMoon(t).lon;
  return ae.Ecliptic(ae.GeoVector(ae.Body[body], t, true)).elon;
}

/** Tropical ascendant in degrees. */
export function ascendant(t: ae.AstroTime, lat: number, lon: number): number {
  const ramc = ((ae.SiderealTime(t) * 15 + lon) % 360) * (Math.PI / 180);
  const T = t.tt / 36525;
  const eps = ((84381.406 - 46.836769 * T - 0.0001831 * T ** 2) / 3600) * (Math.PI / 180);
  const phi = lat * (Math.PI / 180);
  const asc = Math.atan2(
    Math.cos(ramc),
    -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps)),
  );
  return mod360(asc * (180 / Math.PI));
}

export function nakshatraOf(sidereal: number) {
  const index = Math.floor(sidereal / NAK_SPAN);
  const pada = Math.floor((sidereal % NAK_SPAN) / (NAK_SPAN / 4)) + 1;
  return { nakshatra: at(NAKSHATRAS, index), pada };
}

export interface BirthInput {
  /** YYYY-MM-DD, local civil date. */
  date: string;
  /** HH:MM local civil time. */
  time: string;
  /** IANA zone (e.g. Asia/Kolkata) or fixed offset hours. */
  tz: string | number;
  lat?: number;
  lon?: number;
}

export interface Chart {
  utc: string;
  ayanamsa: number;
  moonSidereal: number;
  rashiId: number;
  rashi: string;
  nakshatraId: number;
  nakshatra: string;
  pada: number;
  /** Degrees to the nearest nakshatra boundary. */
  degToNakBoundary: number;
  /** Minutes of birth-time error that would change the nakshatra (Moon ≈ 0.549°/h). */
  minutesToNakChange: number;
  marsSidereal: number;
  venusSidereal: number;
  jupiterSidereal: number;
  lagnaSidereal?: number;
  lagna?: string;
}

const round = (x: number, d: number) => Math.round(x * 10 ** d) / 10 ** d;

export function chart({ date, time, tz, lat, lon }: BirthInput): Chart {
  const utc = localToUtc(date, time, tz);
  const t = ae.MakeTime(utc);
  const ay = lahiri(t.tt + J2000);
  const sid = (l: number) => mod360(l - ay);
  const moon = sid(tropicalLongitude("Moon", t));
  const { nakshatra, pada } = nakshatraOf(moon);
  const boundary = Math.min(moon % NAK_SPAN, NAK_SPAN - (moon % NAK_SPAN));
  const out: Chart = {
    utc: utc.toISOString(),
    ayanamsa: round(ay, 4),
    moonSidereal: round(moon, 4),
    rashiId: Math.floor(moon / 30) + 1,
    rashi: at(SIGNS, Math.floor(moon / 30)).rashi,
    nakshatraId: nakshatra.id,
    nakshatra: nakshatra.name,
    pada,
    degToNakBoundary: round(boundary, 3),
    minutesToNakChange: Math.round((round(boundary, 3) / 0.549) * 60),
    marsSidereal: round(sid(tropicalLongitude("Mars", t)), 3),
    venusSidereal: round(sid(tropicalLongitude("Venus", t)), 3),
    jupiterSidereal: round(sid(tropicalLongitude("Jupiter", t)), 3),
  };
  if (lat !== undefined && lon !== undefined) {
    const lagna = sid(ascendant(t, lat, lon));
    out.lagnaSidereal = round(lagna, 3);
    out.lagna = at(SIGNS, Math.floor(lagna / 30)).rashi;
  }
  return out;
}

export interface TimeOption {
  nakshatraId: number;
  nakshatra: string;
  pada: number;
  rashiId: number;
  rashi: string;
  /** Share of the local day (0-1) with this nakshatra/pada. */
  shareOfDay: number;
}

/** Unknown birth time: every nakshatra/pada the Moon passes through that local day, sampled every 5 min. */
export function unknownTimeOptions(
  date: string,
  tz: string | number,
  fromMinute = 0,
  toMinute = 1440,
): TimeOption[] {
  const seen = new Map<string, TimeOption>();
  const steps = (toMinute - fromMinute) / 5;
  for (let m = fromMinute; m < toMinute; m += 5) {
    const c = chart({
      date,
      time: `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`,
      tz,
    });
    const key = `${c.nakshatraId}-${c.pada}`;
    const prev = seen.get(key);
    if (prev) prev.shareOfDay += 1 / steps;
    else
      seen.set(key, {
        nakshatraId: c.nakshatraId,
        nakshatra: c.nakshatra,
        pada: c.pada,
        rashiId: c.rashiId,
        rashi: c.rashi,
        shareOfDay: 1 / steps,
      });
  }
  return [...seen.values()].map((o) => ({ ...o, shareOfDay: round(o.shareOfDay, 2) }));
}
