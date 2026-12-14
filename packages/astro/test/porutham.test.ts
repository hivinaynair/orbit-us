import { expect, test } from "bun:test";
import { createHash } from "node:crypto";
import { porutham, RAJJU, VEDHA } from "../src/porutham";
import ref from "./fixtures/porutham-pairs.json";

const V = { agree: 1, partial: 0.5, no: 0 } as const;
const ORDER = [
  "dina",
  "gana",
  "mahendra",
  "streeDeergha",
  "yoni",
  "rasi",
  "rasiAdhipati",
  "vasya",
  "rajju",
  "vedha",
] as const;

function row(bn: number, bp: number, gn: number, gp: number): string {
  const p = porutham({ nakshatraId: bn, pada: bp }, { nakshatraId: gn, pada: gp });
  return [bn, bp, gn, gp, ...ORDER.map((k) => V[p.checks[k]]), p.scoreOf10].join(",");
}

test("sampled pairs match the research engine", () => {
  for (const line of ref.sample) {
    const [bn, bp, gn, gp] = line.split(",").map(Number) as [number, number, number, number];
    expect(row(bn, bp, gn, gp)).toBe(line);
  }
});

test("all 11,664 pada pairs match the research engine", () => {
  const lines: string[] = [];
  for (let bn = 1; bn <= 27; bn++)
    for (let bp = 1; bp <= 4; bp++)
      for (let gn = 1; gn <= 27; gn++)
        for (let gp = 1; gp <= 4; gp++) lines.push(row(bn, bp, gn, gp));
  expect(lines.length).toBe(ref.count);
  expect(createHash("sha256").update(lines.join("\n")).digest("hex")).toBe(ref.sha256);
});

test("rasilagnam worked example: Hasta bride, Punarvasu groom = 9 agree + 1 partial", () => {
  // Hasta (13) is wholly in Kanya; Punarvasu pada 1-3 is Mithuna.
  const p = porutham({ nakshatraId: 13, pada: 1 }, { nakshatraId: 7, pada: 1 });
  expect(p.scoreOf10).toBe(9.5);
  expect(p.checks.yoni).toBe("partial");
  expect(p.seriousFlags).toEqual([]);
  expect(p.band).toBe("Excellent");
});

test("tables cover each star exactly once and vedha pairs are symmetric-unique", () => {
  const all = Object.values(RAJJU)
    .flat()
    .sort((a, b) => a - b);
  expect(all).toEqual(Array.from({ length: 27 }, (_, i) => i + 1));
  const keys = VEDHA.map(([a, b]) => [a, b].sort((x, y) => x - y).join("-"));
  expect(new Set(keys).size).toBe(VEDHA.length);
});

test("Rajju failure forces the Low band whatever the score", () => {
  // Same star: same rajju group.
  const p = porutham({ nakshatraId: 4, pada: 1 }, { nakshatraId: 4, pada: 2 });
  expect(p.checks.rajju).toBe("no");
  expect(p.band).toBe("Low");
});

test("options: same-rasi vasya and stricter Sthree Deergha", () => {
  const a = porutham({ nakshatraId: 1, pada: 1 }, { nakshatraId: 2, pada: 1 });
  const b = porutham(
    { nakshatraId: 1, pada: 1 },
    { nakshatraId: 2, pada: 1 },
    { sameRasiVasya: true },
  );
  expect(a.checks.vasya).toBe("no");
  expect(b.checks.vasya).toBe("agree");
  const c = porutham(
    { nakshatraId: 1, pada: 1 },
    { nakshatraId: 10, pada: 1 },
    { streeDeergha: { agree: 15, partial: 9 } },
  );
  expect(c.starCount).toBe(10);
  expect(c.checks.streeDeergha).toBe("partial");
});
