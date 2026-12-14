import type { Trait } from "./instruments";
import type { BigFive } from "./scoring";

/**
 * OrbitUs sky types: 16 personality types derived from Big Five scores, not a sign or a chart.
 * The four letters follow the Big Five mapping in McCrae & Costa 1989 (E/I extraversion, S/N
 * openness, T/F agreeableness, J/P conscientiousness). Neuroticism has no letter, so it is shown
 * as a separate "steady"/"sensitive" note.
 *
 * Never call these "MBTI" or "Myers-Briggs" (trademarks), never derive them from signs, and keep
 * the letter code internal: users see the OrbitUs name. Splits at POMP 50 (the scale midpoint) are
 * a product choice, not population norms; letters within BALANCED_BAND of 50 are shown as balanced.
 */
export type TypeCode =
  | "ISTJ"
  | "ISFJ"
  | "INFJ"
  | "INTJ"
  | "ISTP"
  | "ISFP"
  | "INFP"
  | "INTP"
  | "ESTP"
  | "ESFP"
  | "ENFP"
  | "ENTP"
  | "ESTJ"
  | "ESFJ"
  | "ENFJ"
  | "ENTJ";

export interface SkyType {
  code: TypeCode;
  name: string;
  nameHi: string;
  line: string;
}

export const SKY_TYPES: Record<TypeCode, SkyType> = {
  ISTJ: {
    code: "ISTJ",
    name: "Pole Star",
    nameHi: "ध्रुव तारा",
    line: "Steady, reliable, keeps promises.",
  },
  ISFJ: {
    code: "ISFJ",
    name: "Harvest Moon",
    nameHi: "शरद चंद्र",
    line: "Quietly caring, remembers the little things.",
  },
  INFJ: {
    code: "INFJ",
    name: "Evening Star",
    nameHi: "संध्या तारा",
    line: "Thoughtful, warm, sees what others feel.",
  },
  INTJ: {
    code: "INTJ",
    name: "Observatory",
    nameHi: "वेधशाला",
    line: "Plans ahead, curious about how things work.",
  },
  ISTP: {
    code: "ISTP",
    name: "Satellite",
    nameHi: "उपग्रह",
    line: "Calm, practical, fixes things in the moment.",
  },
  ISFP: {
    code: "ISFP",
    name: "Aurora",
    nameHi: "ध्रुवीय ज्योति",
    line: "Gentle, easygoing, quietly creative.",
  },
  INFP: {
    code: "INFP",
    name: "Nebula",
    nameHi: "नीहारिका",
    line: "Imaginative and kind, open to new ideas.",
  },
  INTP: {
    code: "INTP",
    name: "Quasar",
    nameHi: "क्वासर",
    line: "Curious, independent, loves ideas.",
  },
  ESTP: { code: "ESTP", name: "Meteor", nameHi: "उल्का", line: "Lively, direct, up for anything." },
  ESFP: {
    code: "ESFP",
    name: "Supernova",
    nameHi: "अधिनव तारा",
    line: "Warm, playful, lights up a room.",
  },
  ENFP: {
    code: "ENFP",
    name: "Comet",
    nameHi: "धूमकेतु",
    line: "Enthusiastic, warm, full of new plans.",
  },
  ENTP: {
    code: "ENTP",
    name: "Solar Flare",
    nameHi: "सौर ज्वाला",
    line: "Quick, bold, loves a good debate.",
  },
  ESTJ: {
    code: "ESTJ",
    name: "Meridian",
    nameHi: "याम्योत्तर",
    line: "Organised, decisive, gets things done.",
  },
  ESFJ: {
    code: "ESFJ",
    name: "Full Moon",
    nameHi: "पूर्णिमा",
    line: "Sociable, caring, brings people together.",
  },
  ENFJ: {
    code: "ENFJ",
    name: "Sunrise",
    nameHi: "सूर्योदय",
    line: "Warm, encouraging, brings out the best in others.",
  },
  ENTJ: {
    code: "ENTJ",
    name: "Zenith",
    nameHi: "शिखर",
    line: "Driven, organised, takes the lead.",
  },
};

export const BALANCED_BAND = 10;

export interface Letter {
  letter: string;
  trait: Trait;
  /** Distance of the trait from the midpoint, 0-50. */
  clarity: number;
  balanced: boolean;
}

export interface SkyTypeResult extends SkyType {
  letters: Letter[];
  /** From neuroticism: "sensitive" above the midpoint, else "steady". */
  tone: "steady" | "sensitive";
}

const AXES: [Trait, string, string][] = [
  ["E", "E", "I"],
  ["O", "N", "S"],
  ["A", "F", "T"],
  ["C", "J", "P"],
];

export function skyType(b: BigFive): SkyTypeResult {
  const letters = AXES.map(([trait, hi, lo]) => {
    const p = b.pomp[trait];
    const clarity = Math.abs(p - 50);
    return { letter: p >= 50 ? hi : lo, trait, clarity, balanced: clarity < BALANCED_BAND };
  });
  const code = letters.map((l) => l.letter).join("") as TypeCode;
  return { ...SKY_TYPES[code], letters, tone: b.pomp.N > 50 ? "sensitive" : "steady" };
}
