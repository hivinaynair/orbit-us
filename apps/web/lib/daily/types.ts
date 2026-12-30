import type { Daily, DailyLens, Milestone, Orbit } from "@repo/daily";
import type { Lenses, Mood } from "@repo/db/schema";

export type StepId = "read" | "habit" | "checkIn" | "card";
export type Steps = Record<StepId, boolean>;

export interface PanchangCard {
  weekday: string;
  line: string;
  rows: { name: string; value: string; until: string | null }[];
  sunrise: string;
  sunset: string;
  rahuKaal: string;
}

/** Everything the daily screens need, ready to send to the browser. */
export interface TodayData {
  day: string;
  dateLabel: string;
  me: string;
  partner: { name: string; kind: "linked" | "guest" } | null;
  lens: DailyLens;
  lenses: Lenses;
  daily: Daily;
  steps: Steps;
  mine: {
    mood: Mood | null;
    tags: string[];
    note: string;
    answer: string;
    nudged: boolean;
    reminded: boolean;
  };
  /** Linked partner only. Mood is set only if they chose to share it. */
  theirs: { done: number; checkedIn: boolean; mood: Mood | null; nudgedMe: boolean } | null;
  /** The partner's answer, once both have answered. */
  theirAnswer: string | null;
  orbit: Orbit & { next: Milestone };
  hideStreaks: boolean;
  shareMood: boolean;
  /** Minutes until 3 AM, only after midnight. */
  minutesLeft: number | null;
  /** After a Low or Meh check-in: no confetti, softer words. */
  quiet: boolean;
  talk: {
    label: "Tradition" | "Research-backed";
    time: string;
    note: string;
    citation?: string;
  } | null;
  place: { label: string; chosen: boolean } | null;
  panchang: PanchangCard | null;
  tomorrow: string;
  /** "2:04 AM" when the Moon changes star before the next sunrise. */
  moonLeavesAt: string | null;
  match: { score: number; total: number } | null;
  setup: { birthTime: boolean; partner: boolean };
  canRemind: boolean;
  /** Illustration: their two nakshatras, when both are certain. */
  stars: [string, string] | null;
  timezone: string | null;
}

export const STEP_ORDER: readonly StepId[] = ["read", "habit", "checkIn", "card"];
export const doneCount = (s: Steps) => STEP_ORDER.filter((k) => s[k]).length;
export const nextStep = (s: Steps) => STEP_ORDER.find((k) => !s[k]) ?? null;

export const MOODS: readonly { id: Mood; label: string }[] = [
  { id: "low", label: "Low" },
  { id: "meh", label: "Meh" },
  { id: "okay", label: "Okay" },
  { id: "good", label: "Good" },
  { id: "great", label: "Great" },
];

export const CHECK_IN_TAGS = {
  couple: ["Felt close", "Busy", "Tired", "Laughed", "Argued", "Missed them"],
  solo: ["Calm", "Busy", "Tired", "Laughed", "Worried", "Proud"],
} as const;
