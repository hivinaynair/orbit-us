import { lahiri } from "./chart";

/**
 * Ayanamsa options offered in tradition settings (Lahiri default, 12 Dec decision).
 * Each is the Swiss Ephemeris definition (sweph ayanamsa table): a value at a reference epoch,
 * carried forward by IAU 2006 general precession in longitude, the same way `lahiri` is.
 * Checked in test/ayanamsa.test.ts against published 2025 and 2026 values.
 */
export type Ayanamsa = "lahiri" | "raman" | "kp" | "fagan_bradley";

export const AYANAMSA_LABEL: Record<Ayanamsa, { en: string; hi: string; note: string }> = {
  lahiri: {
    en: "Lahiri (Chitrapaksha)",
    hi: "लाहिड़ी (चित्रपक्ष)",
    note: "Indian government standard (Rashtriya Panchang); most Indian astrologers",
  },
  raman: { en: "Raman", hi: "रमन", note: "B. V. Raman; about 1°27′ less than Lahiri" },
  kp: {
    en: "Krishnamurti (KP)",
    hi: "कृष्णमूर्ति (केपी)",
    note: "Krishnamurti Paddhati; about 5′49″ less than Lahiri",
  },
  fagan_bradley: {
    en: "Fagan-Bradley",
    hi: "फेगन-ब्रैडली",
    note: "Western sidereal astrology; about 53′ more than Lahiri",
  },
};

const J2000 = 2451545.0;
const J1900 = 2415020.0;

function precessionDeg(jdTt: number): number {
  const t = (jdTt - J2000) / 36525;
  return (5028.796195 * t + 1.1054348 * t ** 2 + 0.00007964 * t ** 3) / 3600;
}

/** [reference JD (TT), ayanamsa in degrees at that JD]. Swiss Ephemeris sweph.h ayanamsa[]. */
const EPOCH: Record<Exclude<Ayanamsa, "lahiri">, [number, number]> = {
  raman: [J1900, 360 - 338.98556],
  kp: [J1900, 360 - 337.636111],
  fagan_bradley: [2433282.42346, 24.042044444],
};

/** Ayanamsa in degrees for a Julian day (TT). */
export function ayanamsa(kind: Ayanamsa, jdTt: number): number {
  if (kind === "lahiri") return lahiri(jdTt);
  const [jd0, v0] = EPOCH[kind];
  return v0 + precessionDeg(jdTt) - precessionDeg(jd0);
}
