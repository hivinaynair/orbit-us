import { sql } from "drizzle-orm";
import {
  boolean,
  date,
  index,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  text,
  time,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { user } from "./auth";

export type Language = "en" | "hi" | "hinglish";
export type Lenses = { vedic: boolean; western: boolean; health: boolean };
export type Mood = "low" | "meh" | "okay" | "good" | "great";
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
  /** Browser time zone, for the 3 AM day boundary. */
  timezone: text("timezone"),
  /** Where they live now, for sunrise and Rahu Kaal. Falls back to the birth place. */
  homePlaceId: text("home_place_id"),
  /** Off unless the person turns it on: a linked partner only sees "checked in". */
  shareMood: boolean("share_mood").default(false).notNull(),
  hideStreaks: boolean("hide_streaks").default(false).notNull(),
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

/** One person's four daily steps for one orbit day (which ends at 3 AM). */
export const dailyEntry = pgTable(
  "daily_entry",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    day: date("day").notNull(),
    readAt: timestamp("read_at", { withTimezone: true }),
    habitAt: timestamp("habit_at", { withTimezone: true }),
    checkInAt: timestamp("check_in_at", { withTimezone: true }),
    /** Step 4: Panchang, tarot or the shared question, by lens. */
    cardAt: timestamp("card_at", { withTimezone: true }),
    habitSwaps: integer("habit_swaps").default(0).notNull(),
    mood: text("mood").$type<Mood>(),
    tags: jsonb("tags").$type<string[]>().default([]).notNull(),
    /** Private line. Never shown to the partner. */
    note: text("note"),
    /** The question as asked, with the answer; shown to a partner once both have answered. */
    question: text("question"),
    answer: text("answer"),
    /** When a reminder email for today's habit is due. */
    remindAt: timestamp("remind_at", { withTimezone: true }),
    /** When this person nudged their partner (one a day). */
    nudgedAt: timestamp("nudged_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.day] })],
);
