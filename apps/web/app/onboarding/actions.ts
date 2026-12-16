"use server";

import { db } from "@repo/db";
import {
  type ConsentPurpose,
  consentEvent,
  guestPartner,
  type Language,
  profile,
  user,
} from "@repo/db/schema";
import { and, eq } from "drizzle-orm";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { requireAccount, requireSession } from "@/lib/auth/session";
import { dobToIso, isoToDob, timeTo24h } from "@/lib/onboarding/format";
import { findPlace } from "@/lib/onboarding/place-lookup";
import { APPROX_TIME_OPTIONS, validateBirthDate } from "@/lib/onboarding/places";

/** Bump when the consent notice text changes; consent is asked again. */
const CONSENT_NOTICE_VERSION = "2026-12-13";

export interface BirthInput {
  name: string;
  dob: string;
  time: string;
  approxTimeLabel: string | null;
  placeId: string | null;
}

type Result = { ok: true } | { ok: false; error: string };

async function ensureProfile(userId: string) {
  await db.insert(profile).values({ userId }).onConflictDoNothing();
}

type BirthColumns = {
  birthDate: string;
  birthTime: string | null;
  birthTimeWindow: string | null;
  birthPlaceId: string | null;
  birthPlaceLabel: string | null;
  birthTimezone: string | null;
};

/** Turn form input into stored birth columns, or explain what's wrong. */
function parseBirth(input: BirthInput): { error: string } | { values: BirthColumns } {
  const check = validateBirthDate(input.dob);
  if (check.under18) return { error: "under18" };
  const birthDate = dobToIso(input.dob);
  if (!check.valid || !birthDate) return { error: check.error ?? "Check the date of birth." };

  // Place is optional (reading first); without it we assume Indian time and skip Lagna.
  const place = findPlace(input.placeId);
  if (input.placeId && !place)
    return { error: "Pick a place from the list so we get the right time zone." };

  const window = APPROX_TIME_OPTIONS.find((item) => item.label === input.approxTimeLabel);
  const birthTime = window ? null : input.time.trim() ? timeTo24h(input.time) : null;
  if (!window && input.time.trim() && !birthTime) {
    return { error: "Enter the time like 06:20 AM, or pick a rough window." };
  }
  return {
    values: {
      birthDate,
      birthTime,
      birthTimeWindow: window?.id ?? (birthTime ? null : "unknown"),
      birthPlaceId: place?.id ?? null,
      birthPlaceLabel: place?.fullLabel ?? null,
      birthTimezone: place?.timezone ?? null,
    },
  };
}

export async function saveLanguage(language: Language): Promise<Result> {
  const { user: me } = await requireSession();
  await ensureProfile(me.id);
  await db.update(profile).set({ language }).where(eq(profile.userId, me.id));
  return { ok: true };
}

/**
 * Birthday step (reading first): first name, date of birth, optional time and place, and
 * consent in one go. Runs on the anonymous session the form just created. Optional
 * purposes (journal, partner sharing, usage stats) start off until turned on in You.
 */
export async function saveBirthday(
  input: BirthInput,
): Promise<Result | { ok: false; error: "under18" }> {
  const { user: me } = await requireSession();
  const name = input.name.trim();
  if (!name) return { ok: false, error: "Enter your first name." };
  const parsed = parseBirth(input);
  if ("error" in parsed) return { ok: false, error: parsed.error };

  await ensureProfile(me.id);
  await db.transaction(async (tx) => {
    await tx
      .update(profile)
      .set({ firstName: name, ...parsed.values })
      .where(eq(profile.userId, me.id));
    await tx.update(user).set({ name }).where(eq(user.id, me.id));
    const rows: { purpose: ConsentPurpose; granted: boolean }[] = [
      { purpose: "core", granted: true },
      { purpose: "journal", granted: false },
      { purpose: "share_with_partner", granted: false },
      { purpose: "usage_stats", granted: false },
    ];
    await tx
      .insert(consentEvent)
      .values(
        rows.map((row) => ({ ...row, userId: me.id, noticeVersion: CONSENT_NOTICE_VERSION })),
      );
  });
  return { ok: true };
}

/** "Sharpen your reading": add or change birth time and place, keeping name and date. */
export async function sharpenBirth(input: {
  time: string;
  approxTimeLabel: string | null;
  placeId: string | null;
}): Promise<Result> {
  const { user: me } = await requireSession();
  const [row] = await db.select().from(profile).where(eq(profile.userId, me.id));
  if (!row?.birthDate) return { ok: false, error: "Add your birthday first." };
  const parsed = parseBirth({
    name: row.firstName ?? "",
    dob: isoToDob(row.birthDate),
    ...input,
  });
  if ("error" in parsed) return { ok: false, error: parsed.error };
  await db.update(profile).set(parsed.values).where(eq(profile.userId, me.id));
  return { ok: true };
}

/** Under 18: delete the account we just created and sign out. Nothing is kept. */
export async function rejectUnder18(): Promise<Result> {
  const { user: me } = await requireSession();
  await db.delete(user).where(eq(user.id, me.id));
  await auth.api.signOut({ headers: await headers() }).catch(() => undefined);
  return { ok: true };
}

export async function saveGuestPartner(
  input: BirthInput & { permissionConfirmed: boolean },
): Promise<Result> {
  const { user: me } = await requireAccount();
  if (!input.permissionConfirmed) {
    return { ok: false, error: "Confirm you have their okay first." };
  }
  const nickname = input.name.trim();
  if (!nickname) return { ok: false, error: "Enter what you call them." };
  const parsed = parseBirth(input);
  if ("error" in parsed) {
    return {
      ok: false,
      error: parsed.error === "under18" ? "They need to be 18 or older." : parsed.error,
    };
  }
  if (!parsed.values.birthPlaceLabel) {
    return { ok: false, error: "Pick their birth place from the list." };
  }
  const values = {
    ownerUserId: me.id,
    nickname,
    ...parsed.values,
    birthPlaceLabel: parsed.values.birthPlaceLabel,
    permissionConfirmedAt: new Date(),
  };
  await db
    .insert(guestPartner)
    .values(values)
    .onConflictDoUpdate({ target: guestPartner.ownerUserId, set: values });
  return { ok: true };
}

export async function removeGuestPartner(): Promise<Result> {
  const { user: me } = await requireAccount();
  await db.delete(guestPartner).where(and(eq(guestPartner.ownerUserId, me.id)));
  return { ok: true };
}

export async function finishOnboarding(): Promise<Result> {
  const { user: me } = await requireAccount();
  await ensureProfile(me.id);
  await db.update(profile).set({ onboardedAt: new Date() }).where(eq(profile.userId, me.id));
  return { ok: true };
}
