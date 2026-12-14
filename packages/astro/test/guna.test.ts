import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { gunaMilan } from "../src";
import ref from "./fixtures/guna-pairs.json";

function row(gn: number, gp: number, bn: number, bp: number): number[] {
  const m = gunaMilan({ nakshatraId: gn, pada: gp }, { nakshatraId: bn, pada: bp });
  const s = m.scores;
  return [
    gn,
    gp,
    bn,
    bp,
    s.varna,
    s.vashya,
    s.tara,
    s.yoni,
    s.grahaMaitri,
    s.gana,
    s.bhakoot,
    s.nadi,
    Number(m.nadiDoshaCancelled),
    Number(m.bhakootDoshaCancelled),
  ];
}

test("sampled pada pairs match the research engine", () => {
  for (const r of ref.sample) expect(row(r[0], r[1], r[2], r[3])).toEqual(r);
});

test("all 11,664 pada pairs match the research engine", () => {
  const lines: string[] = [];
  for (let gn = 1; gn <= 27; gn++)
    for (let gp = 1; gp <= 4; gp++)
      for (let bn = 1; bn <= 27; bn++)
        for (let bp = 1; bp <= 4; bp++) lines.push(row(gn, gp, bn, bp).join(","));
  expect(lines.length).toBe(ref.count);
  expect(createHash("sha256").update(lines.join("\n")).digest("hex")).toBe(ref.sha256);
});

test("rasilagnam worked examples", () => {
  const a = gunaMilan({ nakshatraId: 7, pada: 1 }, { nakshatraId: 13, pada: 1 });
  expect([a.scores.grahaMaitri, a.scores.gana, a.scores.bhakoot, a.scores.nadi]).toEqual([
    5, 6, 7, 0,
  ]);
  const b = gunaMilan({ nakshatraId: 16, pada: 1 }, { nakshatraId: 4, pada: 1 });
  expect([b.scores.gana, b.scores.bhakoot, b.scores.nadi]).toEqual([0, 0, 0]);
});
