CREATE TABLE "daily_entry" (
	"user_id" text,
	"day" date,
	"read_at" timestamp with time zone,
	"habit_at" timestamp with time zone,
	"check_in_at" timestamp with time zone,
	"card_at" timestamp with time zone,
	"habit_swaps" integer DEFAULT 0 NOT NULL,
	"mood" text,
	"tags" jsonb DEFAULT '[]' NOT NULL,
	"note" text,
	"question" text,
	"answer" text,
	"nudged_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "daily_entry_pkey" PRIMARY KEY("user_id","day")
);
--> statement-breakpoint
ALTER TABLE "profile" ADD COLUMN "timezone" text;--> statement-breakpoint
ALTER TABLE "profile" ADD COLUMN "home_place_id" text;--> statement-breakpoint
ALTER TABLE "profile" ADD COLUMN "share_mood" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "profile" ADD COLUMN "hide_streaks" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "daily_entry" ADD CONSTRAINT "daily_entry_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;