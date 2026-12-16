import "server-only";
import { db } from "@repo/db";
import { consentEvent, guestPartner, profile } from "@repo/db/schema";
import { desc, eq } from "drizzle-orm";
import { linkedPartnerId } from "../invites";
import { isoToDob, time24hToLabel } from "./format";
import { findPlace } from "./place-lookup";
import { APPROX_TIME_OPTIONS } from "./places";

export interface SavedBirth {
  name: string;
  dob: string;
  time: string;
  approxTimeLabel: string | null;
  place: string;
  placeId: string | null;
  placeSelected: boolean;
}

export interface SavedOnboarding {
  language: "en" | "hi" | "hinglish";
  consentGiven: boolean;
  consent: { journal: boolean; shareWithPartner: boolean; usageStats: boolean };
  birth: SavedBirth | null;
  lenses: { vedic: boolean; western: boolean; health: boolean };
  partner: SavedBirth | null;
  /** True when the partner is a linked account (their birth time stays private). */
  partnerLinked: boolean;
  onboarded: boolean;
}

function toBirth(row: {
  name: string | null;
  birthDate: string | null;
  birthTime: string | null;
  birthTimeWindow: string | null;
  birthPlaceId: string | null;
  birthPlaceLabel: string | null;
}): SavedBirth | null {
  if (!row.birthDate) return null;
  const window = APPROX_TIME_OPTIONS.find((item) => item.id === row.birthTimeWindow);
  const place = findPlace(row.birthPlaceId);
  return {
    name: row.name ?? "",
    dob: isoToDob(row.birthDate),
    time: time24hToLabel(row.birthTime),
    approxTimeLabel: row.birthTime ? null : (window?.label ?? null),
    place: place?.fullLabel ?? row.birthPlaceLabel ?? "",
    placeId: row.birthPlaceId,
    placeSelected: Boolean(row.birthPlaceId),
  };
}

/** Everything onboarding has saved for this person. */
export async function loadOnboarding(userId: string): Promise<SavedOnboarding> {
  const [me] = await db.select().from(profile).where(eq(profile.userId, userId));
  const consents = await db
    .select()
    .from(consentEvent)
    .where(eq(consentEvent.userId, userId))
    .orderBy(desc(consentEvent.createdAt));
  const [partner] = await db
    .select()
    .from(guestPartner)
    .where(eq(guestPartner.ownerUserId, userId));

  let linked: SavedBirth | null = null;
  if (!partner) {
    const partnerId = await linkedPartnerId(userId);
    const [row] = partnerId
      ? await db.select().from(profile).where(eq(profile.userId, partnerId))
      : [];
    const birth = row ? toBirth({ ...row, name: row.firstName }) : null;
    // Never shared with a linked partner: the exact birth time.
    linked = birth ? { ...birth, time: "", approxTimeLabel: null } : null;
  }

  const latest = (purpose: string, fallback: boolean) =>
    consents.find((row) => row.purpose === purpose)?.granted ?? fallback;

  return {
    language: me?.language ?? "en",
    consentGiven: consents.some((row) => row.purpose === "core" && row.granted),
    consent: {
      journal: latest("journal", true),
      shareWithPartner: latest("share_with_partner", true),
      usageStats: latest("usage_stats", false),
    },
    birth: me ? toBirth({ ...me, name: me.firstName }) : null,
    lenses: me?.lenses ?? { vedic: true, western: false, health: true },
    partner: partner ? toBirth({ ...partner, name: partner.nickname }) : linked,
    partnerLinked: Boolean(linked),
    onboarded: Boolean(me?.onboardedAt),
  };
}

/** Where a signed-in person should land next (reading first: birthday, reading, partner). */
export function nextStepPath(state: SavedOnboarding, isAnonymous = false): string {
  if (!state.consentGiven || !state.birth) return "/onboarding/birthday";
  if (isAnonymous) return "/onboarding/reading";
  if (!state.onboarded) return "/onboarding/partner";
  return "/today";
}

/** Raw birth columns for the chart engine. */
export async function loadBirthRow(userId: string) {
  const [me] = await db.select().from(profile).where(eq(profile.userId, userId));
  return me ?? null;
}
