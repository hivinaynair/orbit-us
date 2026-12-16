"use server";

import { db } from "@repo/db";
import { consentEvent, guestPartner, invite, profile, user } from "@repo/db/schema";
import { and, eq, isNull } from "drizzle-orm";
import { getSession, requireAccount } from "@/lib/auth/session";
import { checkInvite, inviterGuestPartner } from "@/lib/invites";

const CONSENT_NOTICE_VERSION = "2026-12-13";

export type JoinCheck =
  | { ok: true; code: string }
  | { ok: false; message: string; kind: "invalid" | "expired" | "taken" | "own" };

/** Look up a code typed on /join. */
export async function lookupInvite(raw: string): Promise<JoinCheck> {
  const session = await getSession();
  const me = session && !session.user.isAnonymous ? session.user.id : null;
  const res = await checkInvite(String(raw ?? "").slice(0, 20), me);
  switch (res.status) {
    case "ok":
      return { ok: true, code: res.code };
    case "expired":
      return {
        ok: false,
        kind: "expired",
        message: `This code expired on ${res.expiredOn}. Ask ${res.inviterName} to send a new one.`,
      };
    case "taken":
      return {
        ok: false,
        kind: "taken",
        message: `${res.inviterName} is already linked with someone. If that’s wrong, they can unlink in You › Partner.`,
      };
    case "own":
      return {
        ok: false,
        kind: "own",
        message: "That’s your own code. Send it to your partner so they can join you.",
      };
    default:
      return {
        ok: false,
        kind: "invalid",
        message: "We can’t find that code. Check the letters, or ask for a fresh one.",
      };
  }
}

/**
 * Link with the inviter. The details they entered about you (if any) become yours; you can
 * correct them first. Returns where to go next.
 */
export async function claimInvite(
  rawCode: string,
  corrected?: { name?: string },
): Promise<{ ok: true; next: string } | { ok: false; message: string }> {
  const { user: me } = await requireAccount();
  const res = await checkInvite(String(rawCode ?? ""), me.id);
  if (res.status !== "ok") return { ok: false, message: "This invite can’t be used any more." };
  const guest = await inviterGuestPartner(res.inviterId);
  await db.insert(profile).values({ userId: me.id }).onConflictDoNothing();
  const [mine] = await db.select().from(profile).where(eq(profile.userId, me.id));

  const claimed = await db.transaction(async (tx) => {
    const [row] = await tx
      .update(invite)
      .set({ claimedByUserId: me.id, claimedAt: new Date() })
      .where(and(eq(invite.code, res.code), isNull(invite.claimedByUserId)))
      .returning();
    if (!row) return false;
    if (guest && !mine?.birthDate) {
      const name = (corrected?.name ?? guest.nickname).trim().slice(0, 60) || guest.nickname;
      await tx
        .update(profile)
        .set({
          firstName: name,
          birthDate: guest.birthDate,
          birthTime: guest.birthTime,
          birthTimeWindow: guest.birthTimeWindow,
          birthPlaceId: guest.birthPlaceId,
          birthPlaceLabel: guest.birthPlaceLabel,
          birthTimezone: guest.birthTimezone,
        })
        .where(eq(profile.userId, me.id));
      await tx.update(user).set({ name }).where(eq(user.id, me.id));
    }
    // Joining is agreeing to the notice and to sharing the match with the inviter.
    await tx.insert(consentEvent).values(
      (
        [
          ["core", true],
          ["share_with_partner", true],
        ] as const
      ).map(([purpose, granted]) => ({
        userId: me.id,
        purpose,
        granted,
        noticeVersion: CONSENT_NOTICE_VERSION,
      })),
    );
    // Their details now belong to them: the inviter's copy goes.
    if (guest) await tx.delete(guestPartner).where(eq(guestPartner.ownerUserId, res.inviterId));
    return true;
  });
  if (!claimed) return { ok: false, message: "This invite was just used. Ask for a fresh one." };
  const hasBirth = Boolean(mine?.birthDate || guest);
  return { ok: true, next: hasBirth ? "/linked" : "/onboarding/birthday" };
}

/** "Remove my details": delete what the inviter entered about you, without linking. */
export async function declineInvite(rawCode: string): Promise<{ ok: boolean }> {
  const { user: me } = await requireAccount();
  const res = await checkInvite(String(rawCode ?? ""), me.id);
  if (res.status !== "ok") return { ok: false };
  await db.delete(guestPartner).where(eq(guestPartner.ownerUserId, res.inviterId));
  return { ok: true };
}
