"use server";

import { db } from "@repo/db";
import { invite } from "@repo/db/schema";
import { and, eq, isNull } from "drizzle-orm";
import { requireAccount } from "@/lib/auth/session";
import { getOrCreateInvite } from "@/lib/invites";

/** This person's open invite code, made on first ask. */
export async function myInvite(): Promise<{ code: string }> {
  const { user } = await requireAccount();
  const row = await getOrCreateInvite(user.id);
  return { code: row.code };
}

/** Retire the open code (it may have gone to the wrong person) and make a fresh one. */
export async function newInvite(): Promise<{ code: string }> {
  const { user } = await requireAccount();
  await db
    .update(invite)
    .set({ expiresAt: new Date() })
    .where(and(eq(invite.inviterUserId, user.id), isNull(invite.claimedByUserId)));
  const row = await getOrCreateInvite(user.id);
  return { code: row.code };
}
