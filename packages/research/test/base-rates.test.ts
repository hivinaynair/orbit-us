import { expect, test } from "bun:test";
import { gunaMilan, porutham } from "@repo/astro";
import { BASE_RATES, GUNA_HISTOGRAM, gunaPercentileBelow, inTen, PAIRS } from "../src";

const totals: number[] = [];
let nadi0 = 0;
let nadiUnc = 0;
let bhak0 = 0;
let bhakUnc = 0;
let rajju = 0;
let vedha = 0;
const pScores: number[] = [];
for (let gn = 1; gn <= 27; gn++)
  for (let gp = 1; gp <= 4; gp++)
    for (let bn = 1; bn <= 27; bn++)
      for (let bp = 1; bp <= 4; bp++) {
        const m = gunaMilan({ nakshatraId: gn, pada: gp }, { nakshatraId: bn, pada: bp });
        totals.push(m.total);
        if (m.nadiDosha) {
          nadi0++;
          if (!m.nadiDoshaCancelled) nadiUnc++;
        }
        if (m.bhakootDosha) {
          bhak0++;
          if (!m.bhakootDoshaCancelled) bhakUnc++;
        }
        const p = porutham({ nakshatraId: bn, pada: bp }, { nakshatraId: gn, pada: gp });
        if (p.checks.rajju === "no") rajju++;
        if (p.checks.vedha === "no") vedha++;
        pScores.push(p.scoreOf10);
      }
const pct = (k: number) => Math.round((k / PAIRS) * 1000) / 10;

test("histogram matches the engine exactly", () => {
  const h = new Map<number, number>();
  for (const t of totals) h.set(t, (h.get(t) ?? 0) + 1);
  expect([...h.entries()].sort((a, b) => a[0] - b[0])).toEqual(
    GUNA_HISTOGRAM.map(([a, b]) => [a, b]),
  );
  expect(GUNA_HISTOGRAM.reduce((s, [, n]) => s + n, 0)).toBe(PAIRS);
});

test("headline base rates match the engine", () => {
  const s = [...totals].sort((a, b) => a - b);
  expect(((s[PAIRS / 2 - 1] ?? 0) + (s[PAIRS / 2] ?? 0)) / 2).toBe(BASE_RATES.gunaMedian);
  expect(Math.round((totals.reduce((a, b) => a + b, 0) / PAIRS) * 100) / 100).toBe(
    BASE_RATES.gunaMean,
  );
  expect(pct(totals.filter((t) => t < 18).length)).toBe(BASE_RATES.gunaUnder18);
  expect(pct(totals.filter((t) => t < 26).length)).toBe(BASE_RATES.gunaUnder26);
  expect(pct(totals.filter((t) => t >= 32).length)).toBe(BASE_RATES.guna32Plus);
  expect(pct(nadi0)).toBe(BASE_RATES.nadiZero);
  expect(pct(nadiUnc)).toBe(BASE_RATES.nadiDoshaUncancelled);
  expect(pct(bhak0)).toBe(BASE_RATES.bhakootZero);
  expect(pct(bhakUnc)).toBe(BASE_RATES.bhakootDoshaUncancelled);
  expect(pct(rajju)).toBe(BASE_RATES.rajjuFail);
  expect(pct(vedha)).toBe(BASE_RATES.vedhaFail);
  expect([...pScores].sort((a, b) => a - b)[PAIRS / 2]).toBe(BASE_RATES.poruthamMedian);
});

test("percentile helper and phrasing", () => {
  expect(gunaPercentileBelow(18)).toBe(BASE_RATES.gunaUnder18);
  expect(gunaPercentileBelow(0)).toBe(0);
  expect(gunaPercentileBelow(37)).toBe(100);
  expect(inTen(30.3)).toBe("about 3 in 10");
  expect(inTen(1.7)).toBe("fewer than 1 in 10");
});
