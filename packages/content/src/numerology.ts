/**
 * Numerology (astrology lens only). Chaldean is the default for OrbitUs users, Pythagorean is in
 * settings (Vinay, 12 Dec). No evidence of predictive validity: present numbers as a reflection
 * prompt, never as a verdict.
 */
export type NumerologySystem = "chaldean" | "pythagorean";

export const NUMEROLOGY_SYSTEMS: Record<NumerologySystem, { label: string; line: string }> = {
  chaldean: {
    label: "Chaldean",
    line: "An older system, popular in India, that gives letters values 1 to 8 by their sound.",
  },
  pythagorean: {
    label: "Pythagorean",
    line: "The common Western system: letters are numbered 1 to 9 in alphabet order.",
  },
};
export const NUMEROLOGY_NOTE = "The two systems can give different numbers. Neither is wrong.";

const ALPHA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const PYTHAGOREAN: Record<string, number> = Object.fromEntries(
  [...ALPHA].map((c, i) => [c, (i % 9) + 1]),
);
// Standard Chaldean table: no letter has 9.
const CHALDEAN_ROWS: [number, string][] = [
  [1, "AIJQY"],
  [2, "BKR"],
  [3, "CGLS"],
  [4, "DMT"],
  [5, "EHNX"],
  [6, "UVW"],
  [7, "OZ"],
  [8, "FP"],
];
const CHALDEAN: Record<string, number> = Object.fromEntries(
  CHALDEAN_ROWS.flatMap(([n, letters]) => [...letters].map((c) => [c, n])),
);
export const LETTER_VALUES: Record<NumerologySystem, Readonly<Record<string, number>>> = {
  chaldean: CHALDEAN,
  pythagorean: PYTHAGOREAN,
};

const MASTER = new Set([11, 22, 33]);

/** Sum digits until one digit, optionally keeping 11, 22, 33. */
export function reduce(n: number, keepMaster = false): number {
  let x = Math.abs(Math.trunc(n));
  while (x > 9 && !(keepMaster && MASTER.has(x)))
    x = [...String(x)].reduce((s, d) => s + Number(d), 0);
  return x;
}

/** Latin letters only, accents folded; other characters are ignored. */
function letters(name: string): string[] {
  return [...name.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase()].filter(
    (c) => c >= "A" && c <= "Z",
  );
}

export interface NameNumber {
  /** Raw letter total (Chaldean readers also read this compound number). */
  compound: number;
  number: number;
}

export function nameNumber(name: string, system: NumerologySystem = "chaldean"): NameNumber {
  const ls = letters(name);
  if (ls.length === 0) throw new RangeError("name has no Latin letters; transliterate first");
  const table = LETTER_VALUES[system];
  const compound = ls.reduce((s, c) => s + (table[c] as number), 0);
  return { compound, number: reduce(compound) };
}

const parse = (iso: string) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) throw new RangeError(`expected YYYY-MM-DD, got ${iso}`);
  return { y: Number(m[1]), m: Number(m[2]), d: Number(m[3]) };
};

/** Reduce month, day and year separately (keeping masters), then add and reduce. */
export function lifePath(birthIso: string): number {
  const { y, m, d } = parse(birthIso);
  return reduce(reduce(m, true) + reduce(d, true) + reduce(y, true), true);
}

export function universalDay(todayIso: string): number {
  return reduce([...todayIso.replace(/-/g, "")].reduce((s, c) => s + Number(c), 0));
}

export function personalDay(birthIso: string, todayIso: string): number {
  const b = parse(birthIso);
  const t = parse(todayIso);
  return reduce(reduce(b.m) + reduce(b.d) + reduce(t.y) + reduce(t.m) + reduce(t.d));
}

export function coupleNumber(birthA: string, birthB: string): number {
  return reduce(lifePath(birthA) + lifePath(birthB), true);
}

export const NUMBER_THEMES: Record<number, string> = {
  1: "Initiative, independence",
  2: "Partnership, sensitivity",
  3: "Play, expression",
  4: "Stability, routine",
  5: "Change, adventure",
  6: "Care, home, responsibility",
  7: "Reflection, privacy",
  8: "Ambition, effort",
  9: "Compassion, letting go",
  11: "Intuition, inspiration",
  22: "Building something big together",
  33: "Service, nurturing",
};
