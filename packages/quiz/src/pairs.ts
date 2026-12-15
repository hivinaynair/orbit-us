import { chronoGap } from "./chronotype";
import type { BigFive, EcrResult } from "./scoring";

/**
 * Pair insights from each partner's own answers. Rules follow the research pack:
 *  - Each person's own traits and the partner's traits (actor/partner effects) matter more than
 *    being similar (Dyrenforth 2010, van Scheppingen 2019), so similarity is never scored.
 *  - Relationship habits outweigh traits (Joel 2020), so every set ends with that reminder.
 *  - No compatibility percentage, no verdicts, no negative forecasts about the partner: "watch"
 *    insights are phrased as something to try together.
 * `findings` ids refer to @repo/research FINDINGS and are checked in tests.
 */

export interface PartnerProfile {
  name: string;
  bigFive?: BigFive;
  attachment?: EcrResult;
  /** MSFsc in hours, from chronotype(). */
  msfsc?: number | null;
}

export type InsightKind = "strength" | "try" | "note";

export interface PairInsight {
  id: string;
  kind: InsightKind;
  text: string;
  findings: string[];
}

const HIGH = 60;
const ECR_HIGH = 4;

export function pairInsights(a: PartnerProfile, b: PartnerProfile): PairInsight[] {
  const out: PairInsight[] = [];
  const both = [a, b] as const;

  if (a.bigFive && b.bigFive) {
    const A = a.bigFive.pomp;
    const B = b.bigFive.pomp;
    if (A.A >= HIGH && B.A >= HIGH)
      out.push({
        id: "both-warm",
        kind: "strength",
        text: `${a.name} and ${b.name} both describe themselves as warm and considerate. That kindness is one of the traits most linked to happier couples.`,
        findings: ["malouff-big-five"],
      });
    if (A.C >= HIGH && B.C >= HIGH)
      out.push({
        id: "both-reliable",
        kind: "strength",
        text: "You both like to follow through on plans. Shared reliability tends to make everyday life smoother.",
        findings: ["malouff-big-five", "visser-traits-mates"],
      });
    for (const [p, q] of [
      [a, b],
      [b, a],
    ] as const) {
      if ((p.bigFive?.pomp.N ?? 0) >= HIGH)
        out.push({
          id: `stress-care-${p === a ? "a" : "b"}`,
          kind: "try",
          text: `${p.name} feels stress strongly. When a talk gets heated, a 20-minute break before carrying on helps, and ${q.name} can offer it without it meaning the talk is over.`,
          findings: ["malouff-big-five", "flooding-break"],
        });
    }
    if (Math.abs(A.E - B.E) >= 30) {
      const [out_, in_] = A.E > B.E ? [a, b] : [b, a];
      out.push({
        id: "social-energy",
        kind: "try",
        text: `${out_.name} gets energy from people and ${in_.name} recharges with quiet. Plan a mix of social evenings and quiet ones; differences like this matter far less than how you treat each other.`,
        findings: ["dyrenforth-similarity", "scheppingen-actor-partner"],
      });
    }
  }

  if (a.attachment && b.attachment) {
    for (const p of both) {
      const at = p.attachment as EcrResult;
      if (at.anxiety > ECR_HIGH)
        out.push({
          id: `reassure-${p === a ? "a" : "b"}`,
          kind: "try",
          text: `${p.name} feels closer with regular reassurance. Small, familiar rituals (a message at lunch, a set time to talk) help most.`,
          findings: ["candel-attachment-meta", "schrage-novel-familiar"],
        });
      if (at.avoidance > ECR_HIGH)
        out.push({
          id: `space-${p === a ? "a" : "b"}`,
          kind: "try",
          text: `${p.name} values some independence. Trying something new together often feels easier than a long heart-to-heart.`,
          findings: ["candel-attachment-meta", "schrage-novel-familiar"],
        });
    }
    if (both.every((p) => (p.attachment as EcrResult).style === "secure"))
      out.push({
        id: "both-secure",
        kind: "strength",
        text: "You both find it fairly easy to lean on each other. That sense of safety supports satisfaction over time.",
        findings: ["candel-attachment-meta"],
      });
  }

  if (a.msfsc != null && b.msfsc != null && chronoGap(a.msfsc, b.msfsc) >= 2) {
    const [early, late] = a.msfsc < b.msfsc ? [a, b] : [b, a];
    out.push({
      id: "body-clocks",
      kind: "try",
      text: `${early.name} is an earlier riser than ${late.name}. Keep important talks for times you are both awake and fed, not late at night or first thing.`,
      findings: ["chronotype", "sleep-conflict", "glucose-aggression"],
    });
  }

  out.push({
    id: "habits-matter-most",
    kind: "note",
    text: "Personality is only part of the story. Feeling appreciated, trusting each other's commitment and handling conflict kindly predict happiness far more.",
    findings: ["joel-predictors"],
  });
  return out;
}
