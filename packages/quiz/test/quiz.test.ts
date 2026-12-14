import { describe, expect, test } from "bun:test";
import { FINDINGS } from "@repo/research";
import {
  AnswerError,
  type Answers,
  CSI4,
  CSI4_BANDS,
  chronoGap,
  chronotype,
  ECRS,
  INSTRUMENTS,
  type Instrument,
  IPIP50,
  KNOW_ME,
  keyed,
  MINI_IPIP,
  pairInsights,
  SKY_TYPES,
  scoreBigFive,
  scoreCsi4,
  scoreEcrS,
  skyType,
} from "../src";

const fill = (inst: Instrument, f: (id: string, i: number) => number): Answers =>
  Object.fromEntries(inst.items.map((it, i) => [it.id, f(it.id, i)]));
const counts = (inst: Instrument) => {
  const c: Record<string, [number, number]> = {};
  for (const it of inst.items) {
    c[it.dimension] ??= [0, 0];
    (c[it.dimension] as [number, number])[it.key === 1 ? 0 : 1]++;
  }
  return c;
};

describe("instruments match their sources", () => {
  test("item counts", () => {
    expect(CSI4.items).toHaveLength(4);
    expect(ECRS.items).toHaveLength(12);
    expect(MINI_IPIP.items).toHaveLength(20);
    expect(IPIP50.items).toHaveLength(50);
  });
  test("ECR-S keying: 6 anxiety (item 8 reversed), 6 avoidance (1, 5, 9 reversed)", () => {
    expect(counts(ECRS)).toEqual({ anxiety: [5, 1], avoidance: [3, 3] });
    const rev = ECRS.items.filter((i) => i.key === -1).map((i) => i.id);
    expect(rev).toEqual(["ecrs_1", "ecrs_5", "ecrs_8", "ecrs_9"]);
  });
  test("Mini-IPIP keying per Donnellan et al. key", () => {
    expect(counts(MINI_IPIP)).toEqual({
      E: [2, 2],
      A: [2, 2],
      C: [2, 2],
      N: [2, 2],
      O: [1, 3],
    });
  });
  test("IPIP-50 keying per ipip.ori.org key (N = reversed Emotional Stability)", () => {
    expect(counts(IPIP50)).toEqual({
      E: [5, 5],
      A: [6, 4],
      C: [6, 4],
      N: [8, 2],
      O: [7, 3],
    });
    // Administration order cycles E, A, C, N, O.
    IPIP50.items.forEach((it, i) => {
      expect(it.dimension).toBe("EACNO"[i % 5] as string);
    });
  });
  test("ids unique, texts unique within instrument, scales sane", () => {
    for (const inst of Object.values(INSTRUMENTS)) {
      expect(new Set(inst.items.map((i) => i.id)).size).toBe(inst.items.length);
      expect(new Set(inst.items.map((i) => i.text)).size).toBe(inst.items.length);
      for (const it of inst.items) expect((it.choices ?? inst.scale).length).toBeGreaterThan(1);
    }
  });
  test("commercial clearance flags", () => {
    expect(CSI4.commercialUseCleared).toBe(false);
    expect(ECRS.commercialUseCleared).toBe(false);
    expect(MINI_IPIP.commercialUseCleared).toBe(true);
    expect(IPIP50.commercialUseCleared).toBe(true);
  });
  test("Mini-IPIP items all appear in IPIP-50 or the IPIP pool wording", () => {
    const fifty = new Set(IPIP50.items.map((i) => i.text));
    const shared = MINI_IPIP.items.filter((i) => fifty.has(i.text));
    // 16 of the 20 Mini-IPIP items are worded exactly as in the 50-item markers.
    expect(shared.length).toBeGreaterThanOrEqual(16);
    for (const m of shared) {
      const f = IPIP50.items.find((i) => i.text === m.text);
      expect(f?.dimension).toBe(m.dimension);
      expect(f?.key).toBe(m.key);
    }
  });
});

describe("CSI-4", () => {
  test("range 0-21 and bands cover it without gaps", () => {
    expect(scoreCsi4(fill(CSI4, () => 0)).total).toBe(0);
    expect(scoreCsi4(fill(CSI4, (_, i) => (i === 0 ? 6 : 5))).total).toBe(21);
    for (let t = 0; t <= 21; t++)
      expect(CSI4_BANDS.filter((b) => t >= b.min && t <= b.max)).toHaveLength(1);
  });
  test("13.5 cut-off", () => {
    const a = scoreCsi4({ csi4_1: 3, csi4_2: 4, csi4_3: 3, csi4_4: 3 });
    expect(a.total).toBe(13);
    expect(a.belowCutoff).toBe(true);
    expect(a.band).toBe("strained");
    const b = scoreCsi4({ csi4_1: 4, csi4_2: 4, csi4_3: 3, csi4_4: 3 });
    expect(b.belowCutoff).toBe(false);
    expect(b.band).toBe("steady");
  });
  test("rejects missing, out-of-range and unknown answers", () => {
    expect(() => scoreCsi4({ csi4_1: 3, csi4_2: 4, csi4_3: 3 })).toThrow(AnswerError);
    expect(() => scoreCsi4({ csi4_1: 3, csi4_2: 6, csi4_3: 3, csi4_4: 3 })).toThrow(AnswerError);
    expect(() => scoreCsi4({ csi4_1: 7, csi4_2: 4, csi4_3: 3, csi4_4: 3 })).toThrow(AnswerError);
    expect(() => scoreCsi4({ csi4_1: 3, csi4_2: 4, csi4_3: 3, csi4_4: 3, x: 1 })).toThrow(
      AnswerError,
    );
  });
});

describe("ECR-S", () => {
  test("reverse keying on a 1-7 scale", () => {
    expect(keyed(ECRS, "ecrs_8", 1)).toBe(7);
    expect(keyed(ECRS, "ecrs_2", 1)).toBe(1);
  });
  test("all-4 answers are neutral and secure", () => {
    const r = scoreEcrS(fill(ECRS, () => 4));
    expect(r).toEqual({ anxiety: 4, avoidance: 4, style: "secure" });
  });
  test("worked example: anxious pattern", () => {
    // Agree with anxiety items, disagree with avoidance items (keyed).
    const ans = fill(ECRS, (id) => {
      const it = ECRS.items.find((i) => i.id === id);
      const high = it?.dimension === "anxiety";
      const raw = high ? 6 : 2;
      return it?.key === 1 ? raw : 8 - raw;
    });
    expect(scoreEcrS(ans)).toEqual({ anxiety: 6, avoidance: 2, style: "anxious" });
  });
  test("quadrants", () => {
    const at = (anx: number, av: number) =>
      scoreEcrS(
        fill(ECRS, (id) => {
          const it = ECRS.items.find((i) => i.id === id);
          const raw = it?.dimension === "anxiety" ? anx : av;
          return it?.key === 1 ? raw : 8 - raw;
        }),
      ).style;
    expect(at(2, 2)).toBe("secure");
    expect(at(6, 2)).toBe("anxious");
    expect(at(2, 6)).toBe("avoidant");
    expect(at(6, 6)).toBe("fearful");
  });
});

describe("Big Five and sky types", () => {
  test("POMP endpoints", () => {
    const allHigh = fill(MINI_IPIP, (id) =>
      MINI_IPIP.items.find((i) => i.id === id)?.key === 1 ? 5 : 1,
    );
    const b = scoreBigFive(MINI_IPIP, allHigh);
    expect(b.pomp).toEqual({ E: 100, A: 100, C: 100, N: 100, O: 100 });
    expect(
      scoreBigFive(
        IPIP50,
        fill(IPIP50, () => 3),
      ).pomp.E,
    ).toBe(50);
  });
  test("non-Big-Five instrument is rejected", () => {
    expect(() =>
      scoreBigFive(
        CSI4,
        fill(CSI4, () => 1),
      ),
    ).toThrow(AnswerError);
  });
  test("all 16 codes reachable and named", () => {
    const seen = new Set<string>();
    for (let m = 0; m < 16; m++) {
      const p = (bit: number) => ((m >> bit) & 1 ? 80 : 20);
      const r = skyType({
        mean: { E: 0, A: 0, C: 0, N: 0, O: 0 },
        pomp: { E: p(0), O: p(1), A: p(2), C: p(3), N: 50 },
      });
      seen.add(r.code);
      expect(r.name.length).toBeGreaterThan(2);
      expect(r.letters.every((l) => !l.balanced)).toBe(true);
    }
    expect(seen.size).toBe(16);
    expect(new Set(Object.values(SKY_TYPES).map((t) => t.name)).size).toBe(16);
  });
  test("example: Comet (E, N, F, P), balanced letters flagged, tone from N", () => {
    const r = skyType({
      mean: { E: 0, A: 0, C: 0, N: 0, O: 0 },
      pomp: { E: 75, O: 70, A: 55, C: 30, N: 65 },
    });
    expect(r.code).toBe("ENFP");
    expect(r.name).toBe("Comet");
    expect(r.letters.find((l) => l.trait === "A")?.balanced).toBe(true);
    expect(r.tone).toBe("sensitive");
  });
  test("no trademarked names or sign words in user-facing text", () => {
    const text = JSON.stringify(SKY_TYPES);
    expect(text).not.toMatch(/MBTI|Myers|Briggs/i);
    expect(text).not.toMatch(
      /Aries|Taurus|Gemini|Cancer|Leo|Virgo|Libra|Scorpio|Sagittarius|Capricorn|Aquarius|Pisces/,
    );
  });
});

describe("chronotype (MCTQ)", () => {
  test("worked example: 23-7 work days, 0-9 free days, 5 work days", () => {
    const r = chronotype({
      workDaysPerWeek: 5,
      work: { sleepPrep: 23, latencyMin: 0, sleepEnd: 7 },
      free: { sleepPrep: 0, latencyMin: 0, sleepEnd: 9 },
      alarmOnFreeDays: false,
    });
    expect(r.msw).toBeCloseTo(3, 6);
    expect(r.msf).toBeCloseTo(4.5, 6);
    expect(r.msfsc).toBeCloseTo(4.5 - (9 - 58 / 7) / 2, 6);
    expect(r.socialJetlag).toBeCloseTo(1.5, 6);
    expect(r.band).toBe("intermediate");
  });
  test("no correction when free-day sleep is not longer", () => {
    const r = chronotype({
      workDaysPerWeek: 5,
      work: { sleepPrep: 22, latencyMin: 30, sleepEnd: 6 },
      free: { sleepPrep: 22, latencyMin: 30, sleepEnd: 6 },
      alarmOnFreeDays: false,
    });
    expect(r.msfsc).toBeCloseTo(2.25, 6);
    expect(r.band).toBe("early");
  });
  test("late sleeper, latency pushes onset past midnight", () => {
    const r = chronotype({
      workDaysPerWeek: 5,
      work: { sleepPrep: 1, latencyMin: 20, sleepEnd: 8 },
      free: { sleepPrep: 2.5, latencyMin: 20, sleepEnd: 11 },
      alarmOnFreeDays: false,
    });
    expect(r.band).toBe("late");
  });
  test("alarm on free days or no free days gives no MSFsc", () => {
    const base = {
      workDaysPerWeek: 5,
      work: { sleepPrep: 23, latencyMin: 0, sleepEnd: 7 },
      free: { sleepPrep: 0, latencyMin: 0, sleepEnd: 9 },
    };
    expect(chronotype({ ...base, alarmOnFreeDays: true }).msfsc).toBeNull();
    expect(chronotype({ ...base, workDaysPerWeek: 7, alarmOnFreeDays: false }).msfsc).toBeNull();
  });
  test("chronoGap wraps midnight", () => {
    expect(chronoGap(23, 1)).toBe(2);
    expect(chronoGap(3, 6)).toBe(3);
  });
});

describe("pair insights", () => {
  const warm = {
    mean: { E: 0, A: 0, C: 0, N: 0, O: 0 },
    pomp: { E: 85, A: 75, C: 70, N: 70, O: 60 },
  };
  const quiet = {
    mean: { E: 0, A: 0, C: 0, N: 0, O: 0 },
    pomp: { E: 30, A: 80, C: 65, N: 35, O: 55 },
  };
  const ins = pairInsights(
    {
      name: "Meera",
      bigFive: warm,
      attachment: { anxiety: 5.2, avoidance: 2.1, style: "anxious" },
      msfsc: 3,
    },
    {
      name: "Arjun",
      bigFive: quiet,
      attachment: { anxiety: 2.5, avoidance: 2.4, style: "secure" },
      msfsc: 5.5,
    },
  );
  test("expected insights fire", () => {
    const ids = ins.map((i) => i.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        "both-warm",
        "both-reliable",
        "stress-care-a",
        "social-energy",
        "reassure-a",
        "body-clocks",
        "habits-matter-most",
      ]),
    );
    expect(ids).not.toContain("both-secure");
    expect(ids).not.toContain("stress-care-b");
  });
  test("every insight cites real findings, no percentages, no verdict words", () => {
    const known = new Set(FINDINGS.map((f) => f.id));
    for (const i of ins) {
      expect(i.findings.length).toBeGreaterThan(0);
      for (const f of i.findings) expect(known.has(f)).toBe(true);
      expect(i.text).not.toMatch(/%|percent|compatib|incompatible|doomed|will fail|bad match/i);
    }
  });
  test("with no data only the habits note remains", () => {
    expect(pairInsights({ name: "A" }, { name: "B" }).map((i) => i.id)).toEqual([
      "habits-matter-most",
    ]);
  });
});

describe("know-me bank", () => {
  test("unique ids, English and Hindi present", () => {
    expect(new Set(KNOW_ME.map((k) => k.id)).size).toBe(KNOW_ME.length);
    for (const k of KNOW_ME) {
      expect(k.en.endsWith("?")).toBe(true);
      expect(k.hi).toMatch(/[ऀ-ॿ]/);
    }
    expect(new Set(KNOW_ME.map((k) => k.topic)).size).toBe(5);
  });
});
