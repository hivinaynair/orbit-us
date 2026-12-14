import { lahiri } from "@repo/astro";
import * as ae from "astronomy-engine";

const J2000 = 2451545.0;
const DAY_MS = 86_400_000;

export const mod360 = (x: number) => ((x % 360) + 360) % 360;

export interface Place {
  lat: number;
  lon: number;
  /** IANA zone, e.g. Asia/Kolkata. */
  tz: string;
  /** Metres above sea level; default 0 (Drik Panchang also uses sea level by default). */
  elevation?: number;
}

/** Apparent tropical longitudes of the Sun and Moon, degrees. */
export function sunMoon(d: Date): { sun: number; moon: number; ayanamsa: number } {
  const t = ae.MakeTime(d);
  return {
    sun: ae.SunPosition(t).elon,
    moon: ae.EclipticGeoMoon(t).lon,
    ayanamsa: lahiri(t.tt + J2000),
  };
}

/** Moon minus Sun, 0-360 (tithi angle). */
export const elongation = (d: Date) => {
  const p = sunMoon(d);
  return mod360(p.moon - p.sun);
};
/** Sidereal (Lahiri) Moon longitude. */
export const moonSidereal = (d: Date) => {
  const p = sunMoon(d);
  return mod360(p.moon - p.ayanamsa);
};
/** Sidereal Sun + Moon, 0-360 (yoga angle). */
export const yogaAngle = (d: Date) => {
  const p = sunMoon(d);
  return mod360(p.sun + p.moon - 2 * p.ayanamsa);
};

/**
 * Next instant after `from` when `angle(t)` reaches the next multiple of `step` degrees.
 * `angle` must increase (mod 360) faster than ~0.5°/day; Moon-based angles do (12-15°/day).
 * Accurate to about 1 second.
 */
export function nextBoundary(angle: (d: Date) => number, from: Date, step: number): Date {
  const a0 = angle(from);
  const target = (Math.floor(a0 / step) + 1) * step;
  const ahead = (d: Date) => {
    // degrees still to go until target, unwrapped around 360
    let g = target - angle(d);
    if (g > 180) g -= 360;
    if (g < -180) g += 360;
    return g;
  };
  let lo = from.getTime();
  let hi = lo + DAY_MS / 4;
  // Expand until we pass the target (Moon angles cross a 12° step in < 1.2 days).
  for (let i = 0; i < 16 && ahead(new Date(hi)) > 0; i++) hi += DAY_MS / 4;
  while (hi - lo > 1000) {
    const mid = (lo + hi) / 2;
    if (ahead(new Date(mid)) > 0) lo = mid;
    else hi = mid;
  }
  return new Date(hi);
}

export function riseSet(
  body: ae.Body,
  place: Place,
  direction: 1 | -1,
  after: Date,
  days = 1,
): Date | null {
  const obs = new ae.Observer(place.lat, place.lon, place.elevation ?? 0);
  const r = ae.SearchRiseSet(body, obs, direction, after, days);
  return r ? r.date : null;
}
