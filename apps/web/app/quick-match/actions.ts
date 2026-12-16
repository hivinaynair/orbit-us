"use server";

import { db } from "@repo/db";
import { consentEvent, guestPartner, profile, user } from "@repo/db/schema";
import { eq } from "drizzle-orm";
import { requireAccount } from "@/lib/auth/session";
import { dobToIso, timeTo24h } from "@/lib/onboarding/format";
import { findPlace } from "@/lib/onboarding/place-lookup";
import { APPROX_TIME_OPTIONS } from "@/lib/onboarding/places";
import {
  checkQuickPerson,
  type QuickMatchResult,
  type QuickPerson,
  quickMatch,
} from "@/lib/onboarding/quick-match";

const CONSENT_NOTICE_VERSION = "2026-12-13";

function clean(p: QuickPerson): QuickPerson {
  return {
    name: String(p?.name ?? "").slice(0, 60),
    dob: String(p?.dob ?? "").slice(0, 20),
    time: String(p?.time ?? "").slice(0, 20),
    approxTimeLabel: p?.approxTimeLabel ? String(p.approxTimeLabel).slice(0, 40) : null,
    place: String(p?.place ?? "").slice(0, 120),
    placeId: p?.placeId ? String(p.placeId).slice(0, 40) : null,
  };
}

export type QuickMatchResponse =
  | { ok: true; result: QuickMatchResult }
  | { ok: false; you: string | null; them: string | null };

/** Work out a match without an account. Nothing is stored. */
export async function runQuickMatch(
  youIn: QuickPerson,
  themIn: QuickPerson,
): Promise<QuickMatchResponse> {
  const you = clean(youIn);
  const them = clean(themIn);
  const youError = checkQuickPerson(you);
  const themError = checkQuickPerson(them);
  if (youError || themError) return { ok: false, you: youError, them: themError };
  const result = quickMatch(you, them);
  if (!result) return { ok: false, you: "Check the date of birth.", them: null };
  return { ok: true, result };
}

function birthColumns(p: QuickPerson) {
  const birthDate = dobToIso(p.dob);
  if (!birthDate) return null;
  const place = findPlace(p.placeId);
  const window = APPROX_TIME_OPTIONS.find((item) => item.label === p.approxTimeLabel);
  const birthTime = window ? null : p.time.trim() ? timeTo24h(p.time) : null;
  return {
    birthDate,
    birthTime,
    birthTimeWindow: window?.id ?? (birthTime ? null : "unknown"),
    birthPlaceId: place?.id ?? null,
    birthPlaceLabel: place?.fullLabel ?? null,
    birthTimezone: place?.timezone ?? null,
  };
}

/**
 * After sign-in from the quick match save sheet: keep your own birth details (unless the
 * account already has them) and the other person as your guest partner, with the okay you
 * confirmed. Returns where to go next.
 */
export async function saveQuickMatch(
  youIn: QuickPerson,
  themIn: QuickPerson,
  permissionConfirmed: boolean,
): Promise<{ ok: true; next: string } | { ok: false; error: string }> {
  const { user: me } = await requireAccount();
  if (!permissionConfirmed) return { ok: false, error: "Confirm you have their okay first." };
  const you = clean(youIn);
  const them = clean(themIn);
  if (checkQuickPerson(you) || checkQuickPerson(them))
    return { ok: false, error: "Those details didn’t come through. Check the match again." };
  const mine = birthColumns(you);
  const theirs = birthColumns(them);
  if (!mine || !theirs) return { ok: false, error: "Check the dates of birth." };

  await db.insert(profile).values({ userId: me.id }).onConflictDoNothing();
  const [existing] = await db.select().from(profile).where(eq(profile.userId, me.id));
  const [partner] = await db
    .select({ id: guestPartner.ownerUserId })
    .from(guestPartner)
    .where(eq(guestPartner.ownerUserId, me.id));

  await db.transaction(async (tx) => {
    if (!existing?.birthDate) {
      await tx
        .update(profile)
        .set({ firstName: you.name.trim(), ...mine })
        .where(eq(profile.userId, me.id));
      await tx.update(user).set({ name: you.name.trim() }).where(eq(user.id, me.id));
      await tx.insert(consentEvent).values(
        (
          [
            ["core", true],
            ["journal", false],
            ["share_with_partner", false],
            ["usage_stats", false],
          ] as const
        ).map(([purpose, granted]) => ({
          userId: me.id,
          purpose,
          granted,
          noticeVersion: CONSENT_NOTICE_VERSION,
        })),
      );
    }
    // One guest partner at a time: an existing one is kept, not replaced.
    if (!partner) {
      await tx.insert(guestPartner).values({
        ownerUserId: me.id,
        nickname: them.name.trim(),
        ...theirs,
        birthPlaceLabel: theirs.birthPlaceLabel ?? "",
        permissionConfirmedAt: new Date(),
      });
    }
  });
  return { ok: true, next: existing?.onboardedAt ? "/today" : "/onboarding/reading" };
}
