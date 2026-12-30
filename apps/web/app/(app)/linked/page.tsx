import { db } from "@repo/db";
import { profile } from "@repo/db/schema";
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { SuryaChandra } from "@repo/ui/surya-chandra";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAccount } from "@/lib/auth/session";
import { linkedPartnerId } from "@/lib/invites";
import { personFromRow, quickMatch } from "@/lib/onboarding/quick-match";

const R = 31;
const CIRC = 2 * Math.PI * R;

export default async function LinkedPage() {
  const { user } = await requireAccount();
  const partnerId = await linkedPartnerId(user.id);
  if (!partnerId) redirect("/today");
  const [me] = await db.select().from(profile).where(eq(profile.userId, user.id));
  const [them] = await db.select().from(profile).where(eq(profile.userId, partnerId));
  const a = me ? personFromRow({ ...me, name: me.firstName }) : null;
  const b = them ? personFromRow({ ...them, name: them.firstName }) : null;
  const match = a && b ? quickMatch(a, b) : null;
  const userName = me?.firstName?.trim() || "You";
  const partnerName = them?.firstName?.trim() || "your partner";

  return (
    <div className="flex min-h-180 flex-col items-center justify-center gap-5 text-center animate-surface-enter">
      <div className="relative animate-pop-in">
        <SuryaChandra pose="cuddle" variant="day" width={300} height={186} />
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-4 size-2 rounded-full bg-saffron"
        />
        <span
          aria-hidden="true"
          className="absolute top-1.5 right-6 size-2 rounded-full bg-chandra"
        />
        <span
          aria-hidden="true"
          className="absolute right-12 bottom-6 size-2 rounded-full bg-sindoor"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-8 size-2 rounded-full bg-success"
        />
      </div>

      <h1 className="m-0 font-display type-display text-foreground">You’re in orbit together</h1>
      <p className="m-0 text-lg text-muted-foreground">
        {userName} and {partnerName} are linked.
        {match ? " Your first match is ready." : ""}
      </p>

      {match ? (
        <Card className="p-5 shadow-none">
          <div className="flex items-center gap-4">
            <svg
              width="72"
              height="72"
              viewBox="0 0 72 72"
              role="img"
              aria-label={`${match.score} of ${match.total}`}
              className="shrink-0"
            >
              <circle
                cx="36"
                cy="36"
                r={R}
                fill="none"
                strokeWidth="8"
                className="stroke-secondary"
              />
              <circle
                cx="36"
                cy="36"
                r={R}
                fill="none"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={CIRC.toFixed(1)}
                strokeDashoffset={(CIRC * (1 - match.score / match.total)).toFixed(1)}
                transform="rotate(-90 36 36)"
                className="stroke-primary"
              />
              <text
                x="36"
                y={Number.isInteger(match.score) ? 46.1 : 42.5}
                textAnchor="middle"
                className={`fill-foreground font-numeral ${Number.isInteger(match.score) ? "text-3xl" : "text-xl"}`}
              >
                {match.score}
              </text>
            </svg>
            <div className="flex flex-col text-left">
              <span className="text-lg font-semibold text-foreground">
                {match.score} of {match.total} gunas
              </span>
              <span className="text-muted-foreground">{match.headline}.</span>
            </div>
          </div>
        </Card>
      ) : null}

      <Button asChild size="lg">
        <Link href="/today">{match ? "See our match" : "Go to today"}</Link>
      </Button>
    </div>
  );
}
