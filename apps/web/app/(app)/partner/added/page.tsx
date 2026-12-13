"use client";

import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { SuryaChandra } from "@repo/ui/surya-chandra";
import { Share } from "lucide-react";
import Link from "next/link";
import { useOnboarding } from "@/lib/mock-onboarding";

export default function PartnerAddedPage() {
  const { userBirth, partnerBirth } = useOnboarding();
  const userName = userBirth.name.trim() || "Meera";
  const partnerName = partnerBirth.name.trim() || "Arjun";

  return (
    <div className="flex min-h-180 flex-col items-center justify-center gap-4.5 text-center animate-surface-enter">
      <div className="animate-pop-in">
        <SuryaChandra pose="cuddle" variant="day" width={260} height={161} />
      </div>

      <Badge variant="vedic">Added by you</Badge>

      <h1 className="m-0 font-display type-display text-foreground">Your match is ready</h1>
      <p className="m-0 text-lg text-muted-foreground">
        {userName} and {partnerName}: 26 of 36 gunas. Water meets fire.
      </p>

      <div className="flex flex-wrap justify-center gap-2">
        <Button asChild size="lg">
          <Link href="/today">See our match</Link>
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
