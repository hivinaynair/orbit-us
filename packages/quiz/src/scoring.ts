import { CSI4, ECRS, type Instrument, type Trait } from "./instruments";

export type Answers = Readonly<Record<string, number>>;

export class AnswerError extends Error {}

function choicesFor(inst: Instrument, id: string) {
  const item = inst.items.find((i) => i.id === id);
  if (!item) throw new AnswerError(`${inst.id}: unknown item ${id}`);
  return { item, choices: item.choices ?? inst.scale };
}

/** Checks every item is answered with one of its own choice values. Extra keys are rejected. */
export function validateAnswers(inst: Instrument, answers: Answers): void {
  for (const id of Object.keys(answers)) choicesFor(inst, id);
  for (const item of inst.items) {
    const v = answers[item.id];
    if (v === undefined) throw new AnswerError(`${inst.id}: ${item.id} not answered`);
    const ok = (item.choices ?? inst.scale).some((c) => c.value === v);
    if (!ok) throw new AnswerError(`${inst.id}: ${item.id} has invalid value ${v}`);
  }
}

/** Item score after reverse-keying: min+max-v for reverse items. */
export function keyed(inst: Instrument, id: string, v: number): number {
  const { item, choices } = choicesFor(inst, id);
  if (item.key === 1) return v;
  const vals = choices.map((c) => c.value);
  return Math.min(...vals) + Math.max(...vals) - v;
}

function means(inst: Instrument, answers: Answers): Record<string, number> {
  validateAnswers(inst, answers);
  const sum: Record<string, number> = {};
  const n: Record<string, number> = {};
  for (const item of inst.items) {
    const v = keyed(inst, item.id, answers[item.id] as number);
    sum[item.dimension] = (sum[item.dimension] ?? 0) + v;
    n[item.dimension] = (n[item.dimension] ?? 0) + 1;
  }
  return Object.fromEntries(
    Object.keys(sum).map((d) => [d, (sum[d] as number) / (n[d] as number)]),
  );
}

// ---------- CSI-4 ----------

export type CsiBand = "struggling" | "strained" | "steady" | "thriving";

export const CSI4_CUTOFF = 13.5;

/**
 * Bands shown instead of a single score (W3 decision, 12 Dec). Only the 13.5 line is validated
 * (Funk & Rogge 2007: below it suggests notable dissatisfaction). The 7 and 18 lines are our own
 * product choice, splitting each side of the cut-off; do not present them as clinical thresholds.
 */
export const CSI4_BANDS: readonly { band: CsiBand; min: number; max: number; label: string }[] = [
  { band: "struggling", min: 0, max: 6, label: "Going through a hard patch" },
  { band: "strained", min: 7, max: 13, label: "Some strain lately" },
  { band: "steady", min: 14, max: 17, label: "Steady" },
  { band: "thriving", min: 18, max: 21, label: "Thriving" },
];

export interface CsiResult {
  total: number;
  band: CsiBand;
  label: string;
  /** True when the total is below the validated 13.5 cut-off. */
  belowCutoff: boolean;
}

export function scoreCsi4(answers: Answers): CsiResult {
  validateAnswers(CSI4, answers);
  const total = CSI4.items.reduce((s, i) => s + (answers[i.id] as number), 0);
  const b = CSI4_BANDS.find((x) => total >= x.min && total <= x.max);
  if (!b) throw new AnswerError(`csi4: total ${total} out of range`);
  return { total, band: b.band, label: b.label, belowCutoff: total < CSI4_CUTOFF };
}

// ---------- ECR-S ----------

export type AttachmentStyle = "secure" | "anxious" | "avoidant" | "fearful";

export interface EcrResult {
  /** Mean 1-7. */
  anxiety: number;
  /** Mean 1-7. */
  avoidance: number;
  /**
   * Nearest style, using the scale midpoint 4 (a mean above 4 counts as high). This split is a
   * product choice for wording; attachment is best treated as two continuous dimensions
   * (Fraley et al. 2000), so lead with the dimensions, not the label.
   */
  style: AttachmentStyle;
}

export const ECR_MIDPOINT = 4;

export function scoreEcrS(answers: Answers): EcrResult {
  const m = means(ECRS, answers);
  const anxiety = m.anxiety as number;
  const avoidance = m.avoidance as number;
  const hiX = anxiety > ECR_MIDPOINT;
  const hiV = avoidance > ECR_MIDPOINT;
  const style: AttachmentStyle = hiX ? (hiV ? "fearful" : "anxious") : hiV ? "avoidant" : "secure";
  return { anxiety, avoidance, style };
}

// ---------- Big Five ----------

export interface BigFive {
  /** Mean 1-5 per trait, N keyed toward neuroticism. */
  mean: Record<Trait, number>;
  /** Percent of maximum possible, 0-100 (not a population percentile). */
  pomp: Record<Trait, number>;
}

export const TRAIT_LABEL: Record<Trait, { en: string; hi: string }> = {
  E: { en: "Extraversion", hi: "बहिर्मुखता" },
  A: { en: "Agreeableness", hi: "सहमतिशीलता" },
  C: { en: "Conscientiousness", hi: "कर्तव्यनिष्ठा" },
  N: { en: "Neuroticism (emotional sensitivity)", hi: "भावनात्मक संवेदनशीलता" },
  O: { en: "Openness / Imagination", hi: "खुलापन" },
};

export function scoreBigFive(inst: Instrument, answers: Answers): BigFive {
  const m = means(inst, answers);
  const traits: Trait[] = ["E", "A", "C", "N", "O"];
  for (const t of traits)
    if (m[t] === undefined) throw new AnswerError(`${inst.id} is not a Big Five instrument`);
  const mean = Object.fromEntries(traits.map((t) => [t, m[t] as number])) as Record<Trait, number>;
  const pomp = Object.fromEntries(
    traits.map((t) => [t, Math.round(((mean[t] - 1) / 4) * 1000) / 10]),
  ) as Record<Trait, number>;
  return { mean, pomp };
}
