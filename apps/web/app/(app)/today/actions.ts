"use server";

import { localToUtc } from "@repo/astro";
import { canonicalZone, milestoneAt } from "@repo/daily";
import { db } from "@repo/db";
import { dailyEntry, type Lenses, type Mood, profile, user } from "@repo/db/schema";
import { and, eq, isNull, sql } from "drizzle-orm";
import { refresh } from "next/cache";
import { canEmail, emailEnabled, sendEmail } from "@/lib/auth/email";
import { requireAccount } from "@/lib/auth/session";
import { loadOrbit, loadToday, REMINDER_HOUR, stepsOf } from "@/lib/daily/load";
import { CHECK_IN_TAGS, doneCount, MOODS } from "@/lib/daily/types";
import { findPlace } from "@/lib/onboarding/place-lookup";

type Result<T = object> = ({ ok: true } & T) | { ok: false; error: string };

const NEW_DAY = "A new day has started. Here is today’s orbit.";
const APP_URL = process.env.BETTER_AUTH_URL ?? "https://orbitus-web.vercel.app";

/** Save onto today's row, refusing a page left open past 3 AM. */
async function save(
  userId: string,
  day: string,
  set: Partial<typeof dailyEntry.$inferInsert>,
): Promise<Result<{ done: number }>> {
  const { today } = await loadOrbit(userId);
  if (today.day !== day) {
    refresh();
    return { ok: false, error: NEW_DAY };
  }
  const [row] = await db
    .insert(dailyEntry)
    .values({ ...set, userId, day })
    .onConflictDoUpdate({
      target: [dailyEntry.userId, dailyEntry.day],
      set: { ...set, updatedAt: new Date() },
    })
    .returning();
  return { ok: true, done: doneCount(stepsOf(row)) };
}

export async function completeStep(
  day: string,
  step: "read" | "habit" | "card",
): Promise<Result<{ done: number }>> {
  const { user: me } = await requireAccount();
  const column = { read: "readAt", habit: "habitAt", card: "cardAt" }[step];
  if (!column) return { ok: false, error: "Unknown step." };
  const result = await save(me.id, day, { [column]: new Date() });
  if (result.ok) refresh();
  return result;
}

export async function saveCheckIn(
  day: string,
  input: { mood: Mood; tags: string[]; note: string },
): Promise<Result<{ celebrate: boolean; done: number }>> {
  const { user: me } = await requireAccount();
  if (!MOODS.some((m) => m.id === input.mood)) return { ok: false, error: "Pick how today felt." };
  const allowed = new Set<string>([...CHECK_IN_TAGS.couple, ...CHECK_IN_TAGS.solo]);
  const saved = await save(me.id, day, {
    checkInAt: new Date(),
    mood: input.mood,
    tags: input.tags.filter((t) => allowed.has(t)),
    note: input.note.trim().slice(0, 1000) || null,
  });
  if (!saved.ok) return saved;

  // Read back with a fresh clock argument: loadOrbit is cached per request.
  const { orbit, link } = await loadOrbit(me.id, Date.now());
  const quiet = input.mood === "low" || input.mood === "meh";
  const worthIt = link ? orbit.todayCounts : Boolean(milestoneAt(orbit.stars));
  refresh();
  return { ok: true, celebrate: worthIt && !quiet, done: saved.done };
}

export async function swapHabit(day: string): Promise<Result> {
  const { user: me } = await requireAccount();
  const result = await save(me.id, day, {});
  if (!result.ok) return result;
  await db
    .update(dailyEntry)
    .set({ habitSwaps: sql`${dailyEntry.habitSwaps} + 1` })
    .where(and(eq(dailyEntry.userId, me.id), eq(dailyEntry.day, day)));
  refresh();
  return { ok: true };
}

/** Email about today's habit at 8 PM their time. Only offered when mail can reach them. */
export async function remindHabit(day: string): Promise<Result> {
  const { user: me } = await requireAccount();
  const [data, { today }] = await Promise.all([loadToday(me.id), loadOrbit(me.id)]);
  if (data.mine.reminded) return { ok: true };
  const tz = data.timezone ?? today.tz;
  const at = localToUtc(today.day, `${REMINDER_HOUR}:00`, tz);
  if (!data.canRemind || !emailEnabled || at <= new Date())
    return { ok: false, error: "Reminders aren’t available right now." };
  const saved = await save(me.id, day, { remindAt: at });
  if (!saved.ok) return saved;
  try {
    await sendEmail({
      to: me.email,
      sendAt: at,
      subject: `Tonight: ${data.daily.habit.title}`,
      text: `${data.daily.habit.body}\n\nMark it done: ${APP_URL}/today\n\nYou asked for this reminder on OrbitUs. Already done it? Enjoy your evening.`,
    });
  } catch {
    await save(me.id, day, { remindAt: null });
    return { ok: false, error: "The reminder didn’t go through. Please try again." };
  }
  refresh();
  return { ok: true };
}

export async function saveAnswer(day: string, answer: string): Promise<Result<{ done: number }>> {
  const { user: me } = await requireAccount();
  const text = answer.trim().slice(0, 1000);
  if (!text) return { ok: false, error: "Write a line first." };
  const data = await loadToday(me.id);
  // The partner may already have seen it, so an answer is final.
  if (data.day === day && data.mine.answer) return { ok: false, error: "You’ve already answered." };
  const result = await save(me.id, day, {
    question: data.daily.question,
    answer: text,
    cardAt: new Date(),
  });
  if (result.ok) refresh();
  return result;
}

/** One kind nudge a day, only while the partner hasn't checked in. */
export async function sendNudge(day: string): Promise<Result> {
  const { user: me } = await requireAccount();
  const { link, today } = await loadOrbit(me.id);
  if (!link) return { ok: false, error: "Link with your partner to send a nudge." };
  if (today.day !== day) return { ok: false, error: NEW_DAY };
  const data = await loadToday(me.id);
  if (data.theirs?.checkedIn) {
    refresh();
    return { ok: true };
  }
  await save(me.id, day, {});
  // Claim the nudge in one statement, so two quick taps can't send two.
  const claimed = await db
    .update(dailyEntry)
    .set({ nudgedAt: new Date() })
    .where(and(eq(dailyEntry.userId, me.id), eq(dailyEntry.day, day), isNull(dailyEntry.nudgedAt)))
    .returning({ day: dailyEntry.day });
  if (claimed.length > 0 && emailEnabled) {
    const [them] = await db.select().from(user).where(eq(user.id, link.id));
    if (them && canEmail(them.email)) {
      // The nudge also shows on their Today page, so a failed email is not a failed nudge.
      await sendEmail({
        to: them.email,
        subject: `${data.me} is thinking of you`,
        text: `${data.me} checked in on OrbitUs today and sent you a gentle nudge.\n\nCheck in when you have a minute: ${APP_URL}/today`,
      }).catch((error) => console.error("nudge email failed", error));
    }
  }
  refresh();
  return { ok: true };
}

async function updateProfile(set: Partial<typeof profile.$inferInsert>): Promise<Result> {
  const { user: me } = await requireAccount();
  await db.update(profile).set(set).where(eq(profile.userId, me.id));
  refresh();
  return { ok: true };
}

export async function setShareMood(on: boolean) {
  return updateProfile({ shareMood: on === true });
}

export async function setHideStreaks(on: boolean) {
  return updateProfile({ hideStreaks: on === true });
}

export async function saveLenses(next: Lenses): Promise<Result> {
  const lenses = {
    vedic: next.vedic === true,
    western: next.western === true,
    health: next.health === true,
  };
  if (!Object.values(lenses).some(Boolean)) return { ok: false, error: "Keep at least one lens." };
  return updateProfile({ lenses });
}

export async function saveHomePlace(placeId: string): Promise<Result> {
  const place = findPlace(placeId);
  if (!place) return { ok: false, error: "Pick a city from the list." };
  return updateProfile({ homePlaceId: place.id });
}

export async function saveTimezone(tz: string): Promise<Result> {
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz });
  } catch {
    return { ok: false, error: "Unknown time zone." };
  }
  return updateProfile({ timezone: canonicalZone(tz) });
}
