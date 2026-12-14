"use client";

import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@repo/ui/dialog";
import { HeroSky } from "@repo/ui/hero-sky";
import { SuryaChandra } from "@repo/ui/surya-chandra";
import { ChevronLeft, Copy, Info, Share, User } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { MOCK_INVITE_CODE, useOnboarding } from "@/lib/mock-onboarding";

function InviteContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { partnerBirth } = useOnboarding();

  const [waiting, setWaiting] = useState(searchParams.get("state") === "waiting");
  const [soloModalOpen, setSoloModalOpen] = useState(searchParams.get("confirm") === "solo");
  const [copiedType, setCopiedType] = useState<"link" | "code" | null>(null);
  const [inviteCode, setInviteCode] = useState(MOCK_INVITE_CODE);
  const [reminderSent, setReminderSent] = useState(false);

  const partnerName = partnerBirth.name.trim() || "Arjun";

  function handleCopy(type: "link" | "code") {
    const text =
      type === "code"
        ? inviteCode
        : `https://orbitus.app/join?code=${encodeURIComponent(inviteCode)}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedType(type);
    window.setTimeout(() => setCopiedType(null), 1800);
  }

  if (waiting) {
    return (
      <OnboardingShell step="done" timeLabel="All set" contentWidth="narrow">
        <div className="flex flex-col gap-5 py-6 animate-surface-enter">
          <div className="flex items-center gap-6">
            <div className="relative size-38 shrink-0">
              <span className="animate-pulse-ring absolute inset-0 rounded-full bg-chandra-tint" />
              <span className="absolute inset-5 flex items-center justify-center">
                <SuryaChandra pose="waving" variant="day" width={110} height={68} />
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
                Invite sent
              </h1>
              <p className="m-0 type-body-lg text-muted-foreground">
                Sent on WhatsApp 2 hours ago. We’ll let you know the moment {partnerName} joins.
              </p>
            </div>
          </div>

          <Card className="p-5 shadow-none">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 size-5 shrink-0 text-foreground" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="font-semibold text-foreground">
                  Meanwhile, your solo orbit is ready
                </span>
                <span className="type-body text-muted-foreground">
                  Daily reading, Guru and journal all work alone.
                </span>
              </div>
            </div>
          </Card>

          <div className="flex flex-wrap gap-2">
            <Button size="lg" onClick={() => router.push("/today")}>
              Go to Today
            </Button>
            <Button variant="outline" size="lg" onClick={() => setReminderSent(true)}>
              {reminderSent ? "Reminder sent" : "Send a reminder"}
            </Button>
            <Button variant="ghost" size="lg" onClick={() => setInviteCode("MRA-9P4")}>
              New code
            </Button>
          </div>
        </div>
      </OnboardingShell>
    );
  }

  return (
    <OnboardingShell
      step={3}
      timeLabel="Last step"
      companion={{
        pose: "waving",
        notes: [
          {
            title: "What they’ll share with you",
            body: "Moon sign, nakshatra, match scores and whether they finished today’s orbit. Never their journal, Guru chats or birth time.",
          },
        ],
      }}
    >
      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        Bring your partner into orbit
      </h1>
      <p className="m-0 type-body-lg text-muted-foreground">
        They add their own birth details. You’ll both see the match once they join.
      </p>

      <HeroSky className="h-55 rounded-xl">
        <div className="flex flex-col items-start gap-1.5 px-8 py-7">
          <span className="text-sm font-semibold text-card-foreground">Your invite code</span>
          <span className="font-display text-5xl leading-16 font-semibold tracking-widest text-card-foreground">
            {inviteCode}
          </span>
          <span className="type-meta text-muted-foreground">
            Works for 7 days. One partner only.
          </span>
        </div>
      </HeroSky>

      <div className="flex flex-wrap gap-2">
        <Button size="lg" onClick={() => setWaiting(true)}>
          <Share className="size-4.5" aria-hidden="true" />
          Share on WhatsApp
        </Button>
        <Button variant="outline" size="lg" onClick={() => handleCopy("link")}>
          <Copy className="size-4.5" aria-hidden="true" />
          {copiedType === "link" ? "Link copied" : "Copy link"}
        </Button>
        <Button variant="ghost" size="lg" onClick={() => handleCopy("code")}>
          {copiedType === "code" ? "Code copied" : "Copy code"}
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Link
          href="/onboarding/partner"
          className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground no-underline hover:text-foreground"
        >
          <ChevronLeft className="size-4 shrink-0" aria-hidden="true" />
          Back
        </Link>
        <span className="flex-1" />
        <Button
          variant="outline"
          size="lg"
          onClick={() => router.push("/onboarding/partner/details")}
        >
          Add their details myself
        </Button>
        <Button variant="ghost" size="lg" onClick={() => setSoloModalOpen(true)}>
          I’ll do it later
        </Button>
      </div>

      <Dialog open={soloModalOpen} onOpenChange={setSoloModalOpen}>
        <DialogContent showClose={false} className="max-w-md p-6">
          <DialogHeader>
            <span className="mb-1 flex size-12 items-center justify-center rounded-full bg-secondary text-foreground">
              <User className="size-6" aria-hidden="true" />
            </span>
            <DialogTitle className="type-title-3">Continue on your own?</DialogTitle>
            <DialogDescription>
              You’ll get daily readings, Guru and the journal. Add your partner any time from You ›
              Partner.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-2 flex flex-col gap-2">
            <Button
              size="lg"
              className="w-full"
              onClick={() => {
                setSoloModalOpen(false);
                router.push("/onboarding/notify");
              }}
            >
              Continue solo
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="w-full"
              onClick={() => setSoloModalOpen(false)}
            >
              Invite partner
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </OnboardingShell>
  );
}

export default function InvitePage() {
  return (
    <Suspense>
      <InviteContent />
    </Suspense>
  );
}
