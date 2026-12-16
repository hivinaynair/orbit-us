CREATE TABLE "invite" (
	"code" text PRIMARY KEY,
	"inviter_user_id" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"claimed_by_user_id" text,
	"claimed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "invite_inviter_idx" ON "invite" ("inviter_user_id");--> statement-breakpoint
CREATE INDEX "invite_claimed_by_idx" ON "invite" ("claimed_by_user_id");--> statement-breakpoint
ALTER TABLE "invite" ADD CONSTRAINT "invite_inviter_user_id_user_id_fkey" FOREIGN KEY ("inviter_user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "invite" ADD CONSTRAINT "invite_claimed_by_user_id_user_id_fkey" FOREIGN KEY ("claimed_by_user_id") REFERENCES "user"("id") ON DELETE SET NULL;