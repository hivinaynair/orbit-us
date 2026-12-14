import "server-only";
import { db } from "@repo/db";
import { consentEvent, guestPartner, profile, user } from "@repo/db/schema";
import { and, eq } from "drizzle-orm";

/**
 * A reading made before sign-in is saved to the account the person signs in to.
 * A returning person keeps what their account already has; the anonymous reading is dropped
 * (Better Auth deletes the anonymous user right after this, cascading its rows).
 */
export async function moveReadingToAccount(fromUserId: string, toUserId: string) {
  await db.transaction(async (tx) => {
    const [existing] = await tx
      .select({ userId: profile.userId, birthDate: profile.birthDate })
      .from(profile)
      .where(eq(profile.userId, toUserId));
    if (existing?.birthDate) return;
    if (existing) await tx.delete(profile).where(eq(profile.userId, toUserId));

    const [moved] = await tx
      .update(profile)
      .set({ userId: toUserId })
      .where(eq(profile.userId, fromUserId))
      .returning({ firstName: profile.firstName });
    if (moved?.firstName) {
      await tx
        .update(user)
        .set({ name: moved.firstName })
        .where(and(eq(user.id, toUserId), eq(user.name, "")));
    }
    await tx
      .update(consentEvent)
      .set({ userId: toUserId })
      .where(eq(consentEvent.userId, fromUserId));
    const [hasPartner] = await tx
      .select({ id: guestPartner.id })
      .from(guestPartner)
      .where(eq(guestPartner.ownerUserId, toUserId));
    if (!hasPartner) {
      await tx
        .update(guestPartner)
        .set({ ownerUserId: toUserId })
        .where(eq(guestPartner.ownerUserId, fromUserId));
    }
  });
}
