import { expect, test } from "bun:test";
import { chart } from "../src/chart";
import { gunaMilan } from "../src/guna";
import type { Manglik } from "../src/manglik";
import { manglik } from "../src/manglik";
import { GANA_TABLES, manglikMatch, manglikWith, matchWith } from "../src/matching";
import charts from "./fixtures/charts.json";

const all: [number, number, number, number][] = [];
for (let gn = 1; gn <= 27; gn++)
  for (let gp = 1; gp <= 4; gp++)
    for (let bn = 1; bn <= 27; bn++) for (let bp = 1; bp <= 4; bp++) all.push([gn, gp, bn, bp]);
const star = (n: number, p: number) => ({ nakshatraId: n, pada: p });

test("default options reproduce gunaMilan exactly for all 11,664 pairs", () => {
  for (const [gn, gp, bn, bp] of all) {
    const a = gunaMilan(star(gn, gp), star(bn, bp));
    const m = matchWith(star(gn, gp), star(bn, bp));
    expect(m.scores).toEqual(a.scores);
    expect(m.total).toBe(a.total);
    expect(m.nadiDoshaCancelled).toBe(a.nadiDoshaCancelled);
    expect(m.bhakootDoshaCancelled).toBe(a.bhakootDoshaCancelled);
  }
});

test("Gana table B differs only in the three documented cells", () => {
  const diff = GANA_TABLES.A.matrix.flatMap((row, i) =>
    row.map((v, j) => (v !== GANA_TABLES.B.matrix[i]?.[j] ? `${i}${j}` : null)).filter(Boolean),
  );
  expect(diff.sort()).toEqual(["01", "10", "20"]);
  // Groom Rakshasa (Krittika 3) + bride Deva (Ashwini 1): 1 under A, 0 under B.
  expect(matchWith(star(3, 1), star(1, 1)).scores.gana).toBe(1);
  expect(matchWith(star(3, 1), star(1, 1), { ganaTable: "B" }).scores.gana).toBe(0);
});

test("turning all parihara rules off leaves every dosha unmitigated", () => {
  for (const [gn, gp, bn, bp] of all.filter((_, i) => i % 7 === 0)) {
    const m = matchWith(star(gn, gp), star(bn, bp), { nadi: [], bhakoot: [], gana: [] });
    expect(m.doshas.nadi.mitigated || m.doshas.bhakoot.mitigated || m.doshas.gana.mitigated).toBe(
      false,
    );
  }
});

test("17 of 36 Bhakoot dosha sign pairs cancel by lords (livepanditji count)", () => {
  // Rashi of pada 1 of a star in each sign: use sign start nakshatras.
  const firstStarOfSign: [number, number][] = [
    [1, 1],
    [3, 2],
    [5, 3],
    [7, 4],
    [10, 1],
    [12, 2],
    [14, 3],
    [16, 4],
    [19, 1],
    [21, 2],
    [23, 3],
    [25, 4],
  ];
  let dosha = 0;
  let cancelled = 0;
  for (let i = 0; i < 12; i++)
    for (let j = i + 1; j < 12; j++) {
      const [gn, gp] = firstStarOfSign[i] as [number, number];
      const [bn, bp] = firstStarOfSign[j] as [number, number];
      const m = matchWith(star(gn, gp), star(bn, bp));
      if (m.doshas.bhakoot.present) {
        dosha++;
        if (m.doshas.bhakoot.mitigated) cancelled++;
      }
    }
  expect(dosha).toBe(36);
  expect(cancelled).toBe(17);
});

test("dosha samya", () => {
  const m = (effective: boolean) => ({ effective }) as Manglik;
  expect(manglikMatch(m(true), m(true))).toEqual({ balanced: true, flag: "both" });
  expect(manglikMatch(m(false), m(false))).toEqual({ balanced: true, flag: "none" });
  expect(manglikMatch(m(true), m(false))).toEqual({ balanced: false, flag: "one" });
});

test("manglikWith south_indian equals manglik() default for every fixture chart", () => {
  for (const { input } of charts.charts) {
    const c = chart(input);
    expect(manglikWith(c)).toEqual(manglik(c));
  }
});

test("north_indian school never flags more references than south_indian", () => {
  for (const { input } of charts.charts) {
    const c = chart(input);
    expect(manglikWith(c, { school: "north_indian" }).flaggedFrom.length).toBeLessThanOrEqual(
      manglikWith(c).flaggedFrom.length,
    );
  }
});
