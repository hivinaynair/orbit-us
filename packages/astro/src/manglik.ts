import type { Chart } from "./chart";

const house = (fromDeg: number, toDeg: number) =>
  ((((Math.floor(toDeg / 30) - Math.floor(fromDeg / 30)) % 12) + 12) % 12) + 1;

/** house -> Mars rashi ids that exempt it. */
const EXEMPT: Record<number, number[]> = {
  2: [3, 6],
  4: [1, 8],
  7: [4, 10],
  8: [9, 12],
  12: [2, 7],
  1: [1],
};

export interface Manglik {
  houseFrom: Record<string, number>;
  flaggedFrom: string[];
  level: "none" | "mild" | "strong";
  cancellations: string[];
  effective: boolean;
}

/** Mars in houses 1, 2, 4, 7, 8, 12 counted from Lagna (if known), Moon and Venus. */
export function manglik(c: Chart, houses: number[] = [1, 2, 4, 7, 8, 12]): Manglik {
  const mars = c.marsSidereal;
  const marsSign = Math.floor(mars / 30) + 1;
  const refs: Record<string, number> = {};
  if (c.lagnaSidereal !== undefined) refs.lagna = c.lagnaSidereal;
  refs.moon = c.moonSidereal;
  refs.venus = c.venusSidereal;
  const houseFrom = Object.fromEntries(Object.entries(refs).map(([k, v]) => [k, house(v, mars)]));
  const flagged = Object.entries(houseFrom).filter(([, h]) => houses.includes(h));
  const cancellations: string[] = [];
  if ([1, 8, 10].includes(marsSign)) cancellations.push("Mars in own sign or exalted");
  if (flagged.some(([, h]) => EXEMPT[h]?.includes(marsSign)))
    cancellations.push("Exempt house/sign pair");
  if ([1, 5, 7, 9].includes(house(c.jupiterSidereal, mars)))
    cancellations.push("Jupiter conjoins or aspects Mars");
  if (c.rashiId === marsSign) cancellations.push("Moon with Mars (Chandra-Mangala)");
  if (c.lagna === "Karka" || c.lagna === "Simha")
    cancellations.push("Mars is yogakaraka for this lagna");
  const level = flagged.length === 0 ? "none" : flagged.length >= 2 ? "strong" : "mild";
  return {
    houseFrom,
    flaggedFrom: flagged.map(([k]) => k),
    level,
    cancellations,
    effective: level !== "none" && cancellations.length === 0,
  };
}
