/**
 * Chronotype from the core Munich ChronoType Questionnaire (Roenneberg et al. 2003; scoring as in
 * Roenneberg et al. 2004 and the MCTQ manual): mid-sleep on free days corrected for oversleep
 * (MSFsc), plus social jetlag. Times are hours after midnight; times before noon on the next day
 * should be passed as 24+ (e.g. 1:30 AM bedtime = 25.5) or use clock values: we unwrap them.
 */

export interface SleepDays {
  /** Clock hour when the person is ready to sleep (lights off), 0-24. */
  sleepPrep: number;
  /** Minutes to fall asleep. */
  latencyMin: number;
  /** Clock hour of waking, 0-24. */
  sleepEnd: number;
}

export interface McTQInput {
  workDaysPerWeek: number;
  work: SleepDays;
  free: SleepDays;
  /** MSFsc is not valid if an alarm is used on free days. */
  alarmOnFreeDays: boolean;
}

export type ChronoBand = "early" | "intermediate" | "late";

export interface ChronoResult {
  /** Mid-sleep on free days, corrected for sleep debt, hours 0-24. */
  msfsc: number | null;
  msf: number;
  msw: number;
  /** |MSF - MSW| in hours. */
  socialJetlag: number;
  sleepWork: number;
  sleepFree: number;
  band: ChronoBand | null;
  reason?: string;
}

/**
 * Bands on MSFsc: before 3:00 early, 3:00-5:00 intermediate, 5:00 or later late. These lines are a
 * product choice for plain wording (population MSFsc centres around 4-5 AM in working adults);
 * use the number for timing maths.
 */
export const CHRONO_EARLY_BEFORE = 3;
export const CHRONO_LATE_FROM = 5;

const wrap = (h: number) => ((h % 24) + 24) % 24;

function onsetAndDuration(d: SleepDays): { onset: number; duration: number } {
  // Onsets in the evening are before midnight; unwrap so onset < end.
  let onset = d.sleepPrep + d.latencyMin / 60;
  if (onset >= 12) onset -= 24;
  let end = d.sleepEnd;
  if (end < onset) end += 24;
  return { onset, duration: end - onset };
}

export function chronotype(i: McTQInput): ChronoResult {
  if (i.workDaysPerWeek < 0 || i.workDaysPerWeek > 7) throw new RangeError("workDaysPerWeek 0-7");
  const w = onsetAndDuration(i.work);
  const f = onsetAndDuration(i.free);
  if (w.duration <= 0 || w.duration > 18 || f.duration <= 0 || f.duration > 18)
    throw new RangeError("implausible sleep duration");
  const wd = i.workDaysPerWeek;
  const msw = w.onset + w.duration / 2;
  const msf = f.onset + f.duration / 2;
  const sdWeek = (w.duration * wd + f.duration * (7 - wd)) / 7;
  const corrected = f.duration > w.duration ? msf - (f.duration - sdWeek) / 2 : msf;
  const base = {
    msf: wrap(msf),
    msw: wrap(msw),
    socialJetlag: Math.abs(msf - msw),
    sleepWork: w.duration,
    sleepFree: f.duration,
  };
  if (i.alarmOnFreeDays)
    return { ...base, msfsc: null, band: null, reason: "alarm used on free days" };
  if (wd === 7) return { ...base, msfsc: null, band: null, reason: "no free days" };
  const msfsc = wrap(corrected);
  // Compare on an unwrapped scale where evening mid-sleeps are negative.
  const m = msfsc >= 12 ? msfsc - 24 : msfsc;
  const band: ChronoBand =
    m < CHRONO_EARLY_BEFORE ? "early" : m < CHRONO_LATE_FROM ? "intermediate" : "late";
  return { ...base, msfsc, band };
}

/** Hours between two MSFsc values, shortest way round the clock. */
export function chronoGap(a: number, b: number): number {
  const d = Math.abs(wrap(a) - wrap(b));
  return Math.min(d, 24 - d);
}
