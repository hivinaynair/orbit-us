import { addDays } from "./dates";

export const REST_DAYS_PER_MONTH = 2;

/** Saptapadi is 21 shared days: seven steps, three times over. */
export const MILESTONES = [
  { days: 7, name: "your first week" },
  { days: 21, name: "Saptapadi" },
  { days: 108, name: "108 days" },
] as const;

export interface Orbit {
  /** Days in a row, rest days bridging gaps. Includes today once it counts. */
  streak: number;
  /** Every day that ever counted. Never goes down. */
  stars: number;
  todayCounts: boolean;
  /** What happened to yesterday. "none" before the first star. */
  yesterday: "counted" | "rest" | "missed" | "none";
  restDaysLeft: number;
}

/** Days that count: both checked in, or, before the two were linked, either of them. */
export function countedDays(
  mine: readonly string[],
  theirs: readonly string[] | null,
  linkedOn: string | null,
): Set<string> {
  if (!theirs || !linkedOn) return new Set(mine);
  const a = new Set(mine);
  const b = new Set(theirs);
  const out = new Set<string>();
  for (const d of [...a, ...b]) if (d < linkedOn || (a.has(d) && b.has(d))) out.add(d);
  return out;
}

/** Walk from the first star to today, spending up to two rest days a month on gaps. */
export function computeOrbit(counted: ReadonlySet<string>, today: string): Orbit {
  const days = [...counted].filter((d) => d <= today).sort();
  const first = days[0];
  const todayCounts = counted.has(today);
  const restUsed = new Map<string, number>();
  let streak = 0;
  let yesterday: Orbit["yesterday"] = "none";
  const last = addDays(today, -1);
  if (first) {
    for (let d = first; d <= last; d = addDays(d, 1)) {
      if (counted.has(d)) {
        streak++;
        yesterday = "counted";
        continue;
      }
      const month = d.slice(0, 7);
      const used = restUsed.get(month) ?? 0;
      if (streak > 0 && used < REST_DAYS_PER_MONTH) {
        restUsed.set(month, used + 1);
        yesterday = "rest";
      } else {
        streak = 0;
        yesterday = "missed";
      }
    }
  }
  return {
    streak: streak + (todayCounts ? 1 : 0),
    stars: days.length,
    todayCounts,
    yesterday,
    restDaysLeft: REST_DAYS_PER_MONTH - (restUsed.get(today.slice(0, 7)) ?? 0),
  };
}

export interface Milestone {
  days: number;
  name: string;
}

/** The milestone a star count is working towards (108, 216, 324… after Saptapadi). */
export function nextMilestone(stars: number): Milestone {
  const fixed = MILESTONES.find((m) => stars < m.days);
  if (fixed) return { days: fixed.days, name: fixed.name };
  const days = (Math.floor(stars / 108) + 1) * 108;
  return { days, name: `${days} days` };
}

/** The milestone reached exactly at this count, if any. */
export function milestoneAt(stars: number): Milestone | null {
  const fixed = MILESTONES.find((m) => m.days === stars);
  if (fixed) return { days: fixed.days, name: fixed.name };
  return stars > 0 && stars % 108 === 0 ? { days: stars, name: `${stars} days` } : null;
}
