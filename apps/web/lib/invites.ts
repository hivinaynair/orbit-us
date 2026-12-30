import "server-only";
import { randomInt } from "node:crypto";
import { db } from "@repo/db";
import { guestPartner, invite, profile, user } from "@repo/db/schema";
import { and, desc, eq, gt, isNotNull, isNull, or } from "drizzle-orm";

const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ";
const MIXED = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const VALID_DAYS = 7;

function newCode(): string {
  const pick = (set: string) => set[randomInt(set.length)];
  return `${pick(LETTERS)}${pick(LETTERS)}${pick(LETTERS)}-${pick(MIXED)}${pick(MIXED)}${pick(MIXED)}`;
}

/** "mra7k2", "MRA 7K2" and "mra-7k2" all mean MRA-7K2. */
export function normaliseCode(raw: string): string {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  return clean.length === 6 ? `${clean.slice(0, 3)}-${clean.slice(3)}` : clean;
}

/** The person's open invite, or a new one. Expired and claimed codes are never reused. */
export async function getOrCreateInvite(userId: string) {
  const [open] = await db
    .select()
    .from(invite)
    .where(
      and(
        eq(invite.inviterUserId, userId),
        isNull(invite.claimedByUserId),
        gt(invite.expiresAt, new Date()),
      ),
    )
    .orderBy(desc(invite.createdAt))
    .limit(1);
  if (open) return open;
  const expiresAt = new Date(Date.now() + VALID_DAYS * 24 * 60 * 60 * 1000);
  for (let attempt = 0; attempt < 5; attempt++) {
    const [row] = await db
      .insert(invite)
      .values({ code: newCode(), inviterUserId: userId, expiresAt })
      .onConflictDoNothing()
      .returning();
    if (row) return row;
  }
  throw new Error("Could not create an invite code");
}

/** Who the person is linked with through a claimed invite, either way round, and since when. */
export async function linkedPartner(userId: string): Promise<{ id: string; since: Date } | null> {
  const [row] = await db
    .select()
    .from(invite)
    .where(
      and(
        isNotNull(invite.claimedByUserId),
        or(eq(invite.inviterUserId, userId), eq(invite.claimedByUserId, userId)),
      ),
    )
    .orderBy(desc(invite.claimedAt))
    .limit(1);
  const id = row?.inviterUserId === userId ? row?.claimedByUserId : row?.inviterUserId;
  return row && id ? { id, since: row.claimedAt ?? row.createdAt } : null;
}

export async function linkedPartnerId(userId: string): Promise<string | null> {
  return (await linkedPartner(userId))?.id ?? null;
}

export type InviteCheck =
  | { status: "ok"; code: string; inviterId: string; inviterName: string }
  | { status: "invalid" }
  | { status: "expired"; inviterName: string; expiredOn: string }
  | { status: "taken"; inviterName: string }
  | { status: "own" };

/** Whether a code can be used by this person (null: not signed in yet). */
export async function checkInvite(raw: string, userId: string | null): Promise<InviteCheck> {
  const code = normaliseCode(raw);
  if (!/^[A-Z]{3}-[A-Z0-9]{3}$/.test(code)) return { status: "invalid" };
  const [row] = await db
    .select({
      code: invite.code,
      inviterUserId: invite.inviterUserId,
      expiresAt: invite.expiresAt,
      claimedByUserId: invite.claimedByUserId,
      firstName: profile.firstName,
      name: user.name,
    })
    .from(invite)
    .innerJoin(user, eq(user.id, invite.inviterUserId))
    .leftJoin(profile, eq(profile.userId, invite.inviterUserId))
    .where(eq(invite.code, code));
  if (!row) return { status: "invalid" };
  const inviterName = (row.firstName || row.name || "Your partner").trim();
  if (userId && row.inviterUserId === userId) return { status: "own" };
  if (row.claimedByUserId && row.claimedByUserId !== userId)
    return { status: "taken", inviterName };
  if (!row.claimedByUserId && row.expiresAt <= new Date())
    return {
      status: "expired",
      inviterName,
      expiredOn: row.expiresAt.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        timeZone: "Asia/Kolkata",
      }),
    };
  // A person already linked through another invite can't take a second one.
  const linked = await linkedPartnerId(row.inviterUserId);
  if (linked && linked !== userId) return { status: "taken", inviterName };
  return { status: "ok", code: row.code, inviterId: row.inviterUserId, inviterName };
}

/** The details the inviter entered about their partner, if any. */
export async function inviterGuestPartner(inviterId: string) {
  const [row] = await db.select().from(guestPartner).where(eq(guestPartner.ownerUserId, inviterId));
  return row ?? null;
}
