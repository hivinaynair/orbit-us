import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { FINDINGS } from "@repo/research";
import {
  coupleNumber,
  dailyCard,
  HELPLINES,
  HELPLINES_CHECKED_ON,
  helplinesFor,
  LETTER_VALUES,
  lifePath,
  NUMBER_THEMES,
  nameNumber,
  personalDay,
  reduce,
  SCENARIOS,
  TAROT,
  tropicalSign,
  universalDay,
  WESTERN_SIGNS,
  westernPair,
} from "../src";

const fx = (f: string) => readFileSync(join(import.meta.dir, "fixtures", f), "utf8");

describe("tarot", () => {
  test("78 cards: 22 major (0-21) and 14 per suit (1-14), unique ids and names", () => {
    expect(TAROT).toHaveLength(78);
    const major = TAROT.filter((c) => c.arcana === "major");
    expect(major.map((c) => c.value).sort((a, b) => a - b)).toEqual([...Array(22).keys()]);
    for (const s of ["wands", "cups", "swords", "pentacles"]) {
      const v = TAROT.filter((c) => c.suit === s).map((c) => c.value);
      expect(v.sort((a, b) => a - b)).toEqual([...Array(14).keys()].map((i) => i + 1));
    }
    expect(new Set(TAROT.map((c) => c.id)).size).toBe(78);
    expect(new Set(TAROT.map((c) => c.name)).size).toBe(78);
    for (const c of TAROT) expect(c.upright.length).toBeGreaterThan(10);
  });

  test("meanings match Waite's text (Wikisource, The Illustrated Key to the Tarot)", () => {
    const ref = JSON.parse(fx("waite-illustrated-key.json")) as Record<
      string,
      { upright: string; reversed: string }
    >;
    // British -> American spelling and punctuation are folded; the Illustrated Key (1918 US
    // edition) abridges these entries, and Waite gives no reversed meaning for the Two of Cups.
    const EXCEPTIONS = new Set(["peki:upright", "peki:reversed", "cu02:reversed"]);
    const UK: [RegExp, string][] = [
      [/our\b/g, "or"],
      [/our([a-z])/g, "or$1"],
      [/shew/g, "show"],
      [/connexion/g, "connection"],
      [/defence/g, "defense"],
    ];
    const norm = (s: string) => {
      let t = s.toLowerCase();
      for (const [a, b] of UK) t = t.replace(a, b);
      return (t.match(/[a-z0-9]+/g) ?? []).join("");
    };
    let checked = 0;
    for (const c of TAROT) {
      const r = ref[c.id];
      expect(r).toBeDefined();
      for (const f of ["upright", "reversed"] as const) {
        if (EXCEPTIONS.has(`${c.id}:${f}`)) continue;
        expect(`${c.id}:${f} ${norm(c[f])}`).toBe(`${c.id}:${f} ${norm((r as never)[f])}`);
        checked++;
      }
    }
    expect(checked).toBe(153);
  });

  test("daily card is deterministic and roughly uniform", () => {
    expect(dailyCard("couple-1:2026-12-14")).toEqual(dailyCard("couple-1:2026-12-14"));
    expect(dailyCard("x").reversed).toBe(false);
    const counts = new Map<string, number>();
    for (let i = 0; i < 78_000; i++) {
      const id = dailyCard(`c${i}:2026-12-14`).card.id;
      counts.set(id, (counts.get(id) ?? 0) + 1);
    }
    expect(counts.size).toBe(78);
    for (const n of counts.values()) expect(Math.abs(n - 1000)).toBeLessThan(150);
    let rev = 0;
    for (let i = 0; i < 2000; i++) if (dailyCard(`k${i}`, { allowReversed: true }).reversed) rev++;
    expect(rev).toBeGreaterThan(850);
    expect(rev).toBeLessThan(1150);
  });
});

describe("numerology", () => {
  test("letter tables: standard Chaldean (no 9) and Pythagorean", () => {
    const ch = LETTER_VALUES.chaldean;
    expect(Object.keys(ch)).toHaveLength(26);
    expect(Object.values(ch)).not.toContain(9);
    expect([ch.A, ch.F, ch.O, ch.U, ch.Z, ch.P]).toEqual([1, 8, 7, 6, 7, 8]);
    const py = LETTER_VALUES.pythagorean;
    expect([py.A, py.I, py.J, py.R, py.S, py.Z]).toEqual([1, 9, 1, 9, 1, 8]);
  });
  test("reduce and master numbers", () => {
    expect(reduce(1990)).toBe(1);
    expect(reduce(29, true)).toBe(11);
    expect(reduce(29)).toBe(2);
    expect(reduce(9)).toBe(9);
  });
  test("worked examples", () => {
    expect(lifePath("1990-07-14")).toBe(4); // 7 + 5 + 1 = 13 -> 4 (research pack example)
    expect(lifePath("2000-01-08")).toBe(11);
    expect(nameNumber("Meera")).toEqual({ compound: 17, number: 8 });
    expect(nameNumber("Meera", "pythagorean")).toEqual({ compound: 24, number: 6 });
    expect(nameNumber("Zoë")).toEqual(nameNumber("Zoe"));
    expect(() => nameNumber("मीरा")).toThrow(RangeError);
    expect(universalDay("2026-12-14")).toBe(9); // 2+0+2+6+1+2+1+4 = 18 -> 9
  });
  test("personal day and couple number stay in range", () => {
    for (let d = 1; d <= 28; d++) {
      const today = `2026-12-${String(d).padStart(2, "0")}`;
      const p = personalDay("1997-04-11", today);
      expect(p).toBeGreaterThanOrEqual(1);
      expect(p).toBeLessThanOrEqual(9);
    }
    expect(NUMBER_THEMES[coupleNumber("1997-04-11", "1995-08-01")]).toBeDefined();
  });
});

describe("western signs", () => {
  test("sign data agrees with the research pack", () => {
    const ref = JSON.parse(fx("zodiac_signs.json")) as {
      id: number;
      western: string;
      element: string;
      modality: string;
      western_traditional_ruler: string;
      western_modern_ruler: string;
      tropical_sun_dates_approx: string;
      degree_start: number;
    }[];
    for (const r of ref) {
      const s = WESTERN_SIGNS[r.id - 1];
      expect([
        s?.name,
        s?.element,
        s?.modality,
        s?.ruler,
        s?.modernRuler,
        s?.sunDates,
        s?.startDeg,
      ]).toEqual([
        r.western,
        r.element,
        r.modality,
        r.western_traditional_ruler,
        r.western_modern_ruler,
        r.tropical_sun_dates_approx,
        r.degree_start,
      ]);
    }
  });
  test("all 144 pairs match the research pack table", () => {
    const rows = fx("western_sign_pairs.csv").trim().split("\n").slice(1);
    expect(rows).toHaveLength(144);
    const id = (n: string) => WESTERN_SIGNS.findIndex((s) => s.name === n) + 1;
    for (const row of rows) {
      const [a, b, , , , , el, mod, dist, aspect, theme] = row.split(",") as string[];
      const p = westernPair(id(a as string), id(b as string));
      const want: (string | number)[] = [
        el ?? "",
        mod ?? "",
        Number(dist),
        aspect ?? "",
        theme ?? "",
      ];
      expect([p.elementRelation, p.modalityRelation, p.distance, p.aspect, p.theme]).toEqual(want);
    }
  });
  test("tropical sign from longitude; sample couple from the screens", () => {
    expect(tropicalSign(0).name).toBe("Aries");
    expect(tropicalSign(359.9).name).toBe("Pisces");
    expect(tropicalSign(-1).name).toBe("Pisces");
    expect(tropicalSign(21).name).toBe("Aries"); // Meera's Sun, 11 Apr 1997
    expect(tropicalSign(129).name).toBe("Leo"); // Arjun's Sun, 1 Aug 1995
  });
  test("pair lines carry no verdicts", () => {
    for (let a = 1; a <= 12; a++)
      for (let b = 1; b <= 12; b++)
        expect(westernPair(a, b).line).not.toMatch(/bad|avoid|doomed|incompatible|fail|%/i);
  });
});

describe("helplines", () => {
  test(`verified list (checked ${HELPLINES_CHECKED_ON})`, () => {
    const by = Object.fromEntries(HELPLINES.map((h) => [h.id, h.dial]));
    expect(by).toMatchObject({
      "erss-112": "112",
      "tele-manas": "14416",
      "women-181": "181",
      "ncw-whatsapp": "7827170170",
      "women-police-1091": "1091",
      "cyber-1930": "1930",
      "childline-1098": "1098",
      icall: "9152987821",
      vandrevala: "+919999666555",
    });
    expect(new Set(HELPLINES.map((h) => h.id)).size).toBe(HELPLINES.length);
    for (const h of HELPLINES) {
      expect(h.dial).toMatch(/^\+?\d{3,13}$/);
      expect(h.source).toMatch(/^https:\/\//);
      expect(h.display.replace(/\D/g, "")).toContain(h.dial.replace(/^\+91|\D/g, "").slice(0, 3));
    }
  });
  test("topic lookup puts 24x7 government lines first", () => {
    const mh = helplinesFor("mental-health");
    expect(mh[0]?.id).toBe("tele-manas");
    expect(mh.at(-1)?.id).toBe("icall");
    expect(helplinesFor("women-safety")[0]?.id).toBe("erss-112");
  });
});

describe("practise scenarios", () => {
  test("cover the research pack categories and cite real findings", () => {
    expect(SCENARIOS.map((s) => s.id)).toEqual([
      "disagreements",
      "dates",
      "money",
      "work_stress",
      "family",
    ]);
    const known = new Set(FINDINGS.map((f) => f.id));
    for (const s of SCENARIOS) {
      expect(s.moves.length).toBeGreaterThanOrEqual(3);
      expect(s.findings.length).toBeGreaterThan(0);
      for (const f of s.findings) expect(known.has(f)).toBe(true);
      expect(JSON.stringify(s)).not.toMatch(/Aries|Taurus|Moon in|nakshatra|10-minute/i);
    }
  });
});
