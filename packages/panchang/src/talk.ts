import type { DayPanchang, Window } from "./day";

/**
 * "Good time to talk" windows for a couple on one day.
 *
 * Two lenses, matching the product decision (12 Dec): astrology users get Choghadiya-based
 * windows labelled as tradition; health-only users get windows from relationship research and
 * never see astrology. Both lenses share the practical constraints (both awake, both free).
 *
 * Research basis for the health lens (ids refer to @repo/research findings):
 *  - glucose-aggression: low blood glucose predicts more aggression toward a spouse
 *    (Bushman et al. 2014, PNAS) -> avoid the hour before a usual meal, prefer after eating.
 *  - sleep-conflict: poor sleep predicts more and worse conflict (Gordon & Chen 2014)
 *    -> keep hard talks at least an hour before either partner's bedtime.
 *  - work-spillover: demanding workdays spill into more anger and withdrawal at home in the
 *    first part of the evening (Story & Repetti 2006) -> leave a buffer after getting home.
 */

export type Lens = "astrology" | "health";

export interface Person {
  /** "HH:MM" local, usual wake and bed times. */
  wake: string;
  bed: string;
  /** Usual meal start times, "HH:MM" local. */
  meals?: string[];
  /** "HH:MM" local, when they usually get home from work (weekday). */
  homeFrom?: string;
  /** Busy windows that day (calendar, commute). */
  busy?: Window[];
}

export interface TalkOptions {
  lens: Lens;
  a: Person;
  b: Person;
  /** Shortest useful window in minutes (default 30). */
  minMinutes?: number;
  /** Minutes before a meal to avoid (default 60). */
  preMealBuffer?: number;
  /** Minutes before bed to avoid (default 60). */
  preBedBuffer?: number;
  /** Minutes after getting home to avoid (default 45). */
  homeBuffer?: number;
}

export interface TalkWindow extends Window {
  /** Higher is better; for sorting only. */
  score: number;
  /** Short machine reasons the UI turns into copy. */
  reasons: string[];
}

const MIN = 60_000;

/** Local "HH:MM" on the panchang's civil date (or the next day if before sunrise) as a Date. */
export function localTime(p: DayPanchang, hhmm: string): Date {
  const [h = 0, m = 0] = hhmm.split(":").map(Number);
  // Offset of the place at sunrise; DST changes at 02:00 do not touch the waking day.
  const off = tzOffsetMinutes(p.sunrise, p.place.tz);
  const [y = 0, mo = 1, d = 1] = p.date.split("-").map(Number);
  let t = Date.UTC(y, mo - 1, d, h, m) - off * MIN;
  if (t < p.sunrise.getTime() - 3 * 3600_000) t += 86_400_000; // after-midnight times
  return new Date(t);
}

export function tzOffsetMinutes(at: Date, tz: string): number {
  const f = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  }).formatToParts(at);
  const g = (t: string) => Number(f.find((x) => x.type === t)?.value);
  const asUtc = Date.UTC(g("year"), g("month") - 1, g("day"), g("hour"), g("minute"));
  return Math.round((asUtc - Math.floor(at.getTime() / MIN) * MIN) / MIN);
}

/** Subtract `cut` windows from `base` windows. */
export function subtract(base: Window[], cut: Window[]): Window[] {
  let out = base;
  for (const c of cut) {
    const next: Window[] = [];
    for (const w of out) {
      if (c.end <= w.start || c.start >= w.end) {
        next.push(w);
        continue;
      }
      if (c.start > w.start) next.push({ start: w.start, end: c.start });
      if (c.end < w.end) next.push({ start: c.end, end: w.end });
    }
    out = next;
  }
  return out;
}

export function intersect(a: Window[], b: Window[]): Window[] {
  const out: Window[] = [];
  for (const x of a)
    for (const y of b) {
      const s = new Date(Math.max(x.start.getTime(), y.start.getTime()));
      const e = new Date(Math.min(x.end.getTime(), y.end.getTime()));
      if (e > s) out.push({ start: s, end: e });
    }
  return out.sort((p, q) => p.start.getTime() - q.start.getTime());
}

function awake(p: DayPanchang, who: Person, preBed: number): Window[] {
  const wake = localTime(p, who.wake);
  let bed = localTime(p, who.bed);
  if (bed <= wake) bed = new Date(bed.getTime() + 86_400_000);
  return [{ start: wake, end: new Date(bed.getTime() - preBed * MIN) }];
}

function personBlocks(
  p: DayPanchang,
  who: Person,
  o: Required<Omit<TalkOptions, "a" | "b" | "lens">>,
) {
  const cut: Window[] = [...(who.busy ?? [])];
  for (const m of who.meals ?? []) {
    const t = localTime(p, m);
    cut.push({ start: new Date(t.getTime() - o.preMealBuffer * MIN), end: t });
  }
  if (who.homeFrom) {
    const t = localTime(p, who.homeFrom);
    cut.push({
      start: new Date(t.getTime() - 60 * MIN),
      end: new Date(t.getTime() + o.homeBuffer * MIN),
    });
  }
  return cut;
}

export function talkWindows(p: DayPanchang, opts: TalkOptions): TalkWindow[] {
  const o = {
    minMinutes: opts.minMinutes ?? 30,
    preMealBuffer: opts.preMealBuffer ?? 60,
    preBedBuffer: opts.preBedBuffer ?? 60,
    homeBuffer: opts.homeBuffer ?? 45,
  };
  let free = intersect(awake(p, opts.a, o.preBedBuffer), awake(p, opts.b, o.preBedBuffer));
  free = subtract(free, [...personBlocks(p, opts.a, o), ...personBlocks(p, opts.b, o)]);

  let scored: TalkWindow[];
  if (opts.lens === "astrology") {
    const bad: Window[] = [
      p.inauspicious.rahuKaal,
      p.inauspicious.yamaganda,
      p.inauspicious.gulikaKaal,
      ...p.inauspicious.durMuhurtam,
    ];
    const segs = [...p.choghadiya.day, ...p.choghadiya.night].filter(
      (s) => s.quality === "good" && !s.vela,
    );
    scored = [];
    for (const s of segs) {
      for (const w of subtract(intersect(free, [s]), bad)) {
        scored.push({
          ...w,
          score: s.name === "Amrit" ? 3 : 2,
          reasons: [`choghadiya:${s.name}`, "tradition"],
        });
      }
    }
  } else {
    const after = (opts.a.meals ?? []).concat(opts.b.meals ?? []).map((m) => localTime(p, m));
    scored = free.map((w) => {
      const reasons = ["both-free", "not-hungry", "rested"];
      // Prefer windows that start within 2 h after a meal (glucose-aggression).
      const fed = after.some((m) => w.start >= m && w.start.getTime() - m.getTime() <= 120 * MIN);
      if (fed) reasons.push("after-meal");
      return { ...w, score: 1 + (fed ? 1 : 0), reasons };
    });
  }
  return scored
    .filter((w) => w.end.getTime() - w.start.getTime() >= o.minMinutes * MIN)
    .sort((x, y) => y.score - x.score || x.start.getTime() - y.start.getTime());
}
