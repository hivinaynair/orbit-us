/**
 * Base rates for Vedic matching: what share of all possible couples gets each result, so the app
 * can say "about 3 in 10 couples score under 18" instead of presenting a low score as a verdict
 * (W3 decision, 12 Dec). Computed over all 11,664 groom/bride nakshatra-pada pairs with the
 * default engine in @repo/astro (each pada equally likely, which is close to real births since
 * the Moon spends about equal time in each). test/base-rates.test.ts recomputes every number.
 */

export const PAIRS = 11_664;

/** Guna Milan total -> number of pada pairs with that total. */
export const GUNA_HISTOGRAM: readonly (readonly [number, number])[] = [
  [2.5, 8],
  [3, 28],
  [3.5, 8],
  [4, 36],
  [4.5, 28],
  [5, 16],
  [5.5, 36],
  [6, 16],
  [6.5, 8],
  [7, 26],
  [7.5, 26],
  [8, 18],
  [8.5, 61],
  [9, 44],
  [9.5, 76],
  [10, 63],
  [10.5, 53],
  [11, 124],
  [11.5, 120],
  [12, 205],
  [12.5, 107],
  [13, 321],
  [13.5, 116],
  [14, 237],
  [14.5, 190],
  [15, 178],
  [15.5, 193],
  [16, 234],
  [16.5, 308],
  [17, 265],
  [17.5, 388],
  [18, 301],
  [18.5, 329],
  [19, 347],
  [19.5, 298],
  [20, 588],
  [20.5, 186],
  [21, 350],
  [21.5, 276],
  [22, 168],
  [22.5, 449],
  [23, 94],
  [23.5, 425],
  [24, 206],
  [24.5, 544],
  [25, 353],
  [25.5, 267],
  [26, 585],
  [26.5, 282],
  [27, 471],
  [27.5, 204],
  [28, 566],
  [28.5, 140],
  [29, 74],
  [29.5, 177],
  [30, 43],
  [30.5, 89],
  [31, 49],
  [31.5, 62],
  [32, 28],
  [32.5, 12],
  [33, 72],
  [34, 58],
  [34.5, 12],
  [35, 14],
  [36, 8],
];

/** Headline shares in percent (one decimal). */
export const BASE_RATES = {
  gunaMedian: 21,
  gunaMean: 20.87,
  gunaUnder18: 30.3,
  gunaUnder26: 74.7,
  guna32Plus: 1.7,
  nadiZero: 33.3,
  nadiDoshaUncancelled: 25.6,
  bhakootZero: 50,
  bhakootDoshaUncancelled: 26.4,
  rajjuFail: 21,
  vedhaFail: 4.1,
  poruthamMedian: 5.5,
} as const;

/** Share (0-100) of all pairs scoring strictly below `total`. */
export function gunaPercentileBelow(total: number): number {
  const below = GUNA_HISTOGRAM.filter(([t]) => t < total).reduce((s, [, n]) => s + n, 0);
  return Math.round((below / PAIRS) * 1000) / 10;
}

/** "About 3 in 10" style phrasing for a percentage. */
export function inTen(pct: number): string {
  const n = Math.round(pct / 10);
  if (n <= 0) return "fewer than 1 in 10";
  if (n >= 10) return "nearly all";
  return `about ${n} in 10`;
}
