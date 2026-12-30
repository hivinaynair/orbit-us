import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

/** Drizzle relations v2 for the whole schema (Better Auth tables included). */
export const relations = defineRelations(schema, (r) => ({
  user: {
    sessions: r.many.session(),
    accounts: r.many.account(),
    profile: r.one.profile(),
    guestPartner: r.one.guestPartner(),
    consentEvents: r.many.consentEvent(),
    dailyEntries: r.many.dailyEntry(),
    invites: r.many.invite({ from: r.user.id, to: r.invite.inviterUserId }),
  },
  session: { user: r.one.user({ from: r.session.userId, to: r.user.id }) },
  account: { user: r.one.user({ from: r.account.userId, to: r.user.id }) },
  profile: { user: r.one.user({ from: r.profile.userId, to: r.user.id }) },
  guestPartner: { owner: r.one.user({ from: r.guestPartner.ownerUserId, to: r.user.id }) },
  consentEvent: { user: r.one.user({ from: r.consentEvent.userId, to: r.user.id }) },
  dailyEntry: { user: r.one.user({ from: r.dailyEntry.userId, to: r.user.id }) },
  invite: {
    inviter: r.one.user({ from: r.invite.inviterUserId, to: r.user.id }),
  },
}));
