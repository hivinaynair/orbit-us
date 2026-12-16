import { sql } from "drizzle-orm";
import {
  boolean,
  date,
  index,
  jsonb,
  pgTable,
  text,
  time,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { user } from "./auth";

export type Language = "en" | "hi" | "hinglish";
export type Lenses = { vedic: boolean; western: boolean; health: boolean };
export type ConsentPurpose = "core" | "journal" | "share_with_partner" | "usage_stats";

/** One row per person: birth details, language and lenses picked during onboarding. */
export const profile = pgTable("profile", {
  userId: text("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),
  firstName: text("first_name"),
  birthDate: date("birth_date"),
  /** Exact local birth time, when known. */
  birthTime: time("birth_time"),
  /** One of the six 4-hour windows (or "unknown") when the exact time isn't known. */
  birthTimeWindow: text("birth_time_window"),
  birthPlaceId: text("birth_place_id"),
  birthPlaceLabel: text("birth_place_label"),
  birthTimezone: text("birth_timezone"),
  language: text("language").$type<Language>().default("en").notNull(),
  lenses: jsonb("lenses")
    .$type<Lenses>()
    .default({ vedic: true, western: false, health: true })
    .notNull(),
  onboardedAt: timestamp("onboarded_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

/** DPDP consent log. Append-only: the latest row per purpose is the current choice. */
export const consentEvent = pgTable(
  "consent_event",
  {
    id: text("id").primaryKey().default(sql`gen_random_uuid()`),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    purpose: text("purpose").$type<ConsentPurpose>().notNull(),
    granted: boolean("granted").notNull(),
    noticeVersion: text("notice_version").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("consent_event_user_purpose_idx").on(table.userId, table.purpose)],
);

/** A partner the person added themselves (not on OrbitUs). Only the four birth fields. */
export const guestPartner = pgTable(
  "guest_partner",
  {
    id: text("id").primaryKey().default(sql`gen_random_uuid()`),
    ownerUserId: text("owner_user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    nickname: text("nickname").notNull(),
    birthDate: date("birth_date").notNull(),
    birthTime: time("birth_time"),
    birthTimeWindow: text("birth_time_window"),
    birthPlaceId: text("birth_place_id"),
    birthPlaceLabel: text("birth_place_label").notNull(),
    birthTimezone: text("birth_timezone"),
    /** When the owner confirmed they have the partner's okay (DPDP). */
    permissionConfirmedAt: timestamp("permission_confirmed_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  // One added partner at a time.
  (table) => [uniqueIndex("guest_partner_owner_idx").on(table.ownerUserId)],
);

/** A code one person shares so their partner can join and link with them. */
export const invite = pgTable(
  "invite",
  {
    /** Shown as ABC-123: letters and digits that can't be misread. */
    code: text("code").primaryKey(),
    inviterUserId: text("inviter_user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    claimedByUserId: text("claimed_by_user_id").references(() => user.id, {
      onDelete: "set null",
    }),
    claimedAt: timestamp("claimed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("invite_inviter_idx").on(table.inviterUserId),
    index("invite_claimed_by_idx").on(table.claimedByUserId),
  ],
);
