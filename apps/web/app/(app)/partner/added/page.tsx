import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { SuryaChandra } from "@repo/ui/surya-chandra";
import { Share } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAccount } from "@/lib/auth/session";
import { loadToday } from "@/lib/daily/load";

export default async function PartnerAddedPage() {
  const { user } = await requireAccount();
  const { me, partner, match } = await loadToday(user.id);
  if (!partner) redirect("/onboarding/partner");
  const partnerName = partner.name;

  return (
    <div className="flex min-h-180 flex-col items-center justify-center gap-4.5 text-center animate-surface-enter">
      <div className="animate-pop-in">
        <SuryaChandra pose="cuddle" variant="day" width={260} height={161} />
      </div>

      <Badge variant="vedic">Added by you</Badge>

      <h1 className="m-0 font-display type-display text-foreground">
        {match ? "Your match is ready" : `${partnerName} is in your orbit`}
      </h1>
      <p className="m-0 text-lg text-muted-foreground">
        {match
          ? `${me} and ${partnerName}: ${match.score} of ${match.total} gunas.`
          : "Your daily page now speaks to both of you."}
      </p>

      <div className="flex flex-wrap justify-center gap-2">
        <Button asChild size="lg">
          <Link href="/today">Go to today</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/onboarding/partner/invite">
            <Share className="size-4.5" aria-hidden="true" />
            Invite {partnerName} on WhatsApp
          </Link>
        </Button>
      </div>

      <span className="text-sm text-muted-foreground">
        If {partnerName} joins, they can check the details and share your daily orbit.
      </span>
    </div>
  );
}
