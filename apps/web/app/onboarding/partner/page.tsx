"use client";

import { Button } from "@repo/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@repo/ui/dialog";
import { cn } from "@repo/ui/lib/cn";
import { Check, CheckCircle2, ChevronLeft, Heart, Share, Sun, User } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { finishOnboarding } from "@/app/onboarding/actions";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { useOnboarding } from "@/lib/mock-onboarding";

function PartnerChoiceContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { partnerMode, setPartnerMode } = useOnboarding();
  const [soloModalOpen, setSoloModalOpen] = useState(searchParams.get("confirm") === "solo");

  function handleContinue() {
    if (partnerMode === "add") {
      router.push("/onboarding/partner/details");
    } else {
      setSoloModalOpen(true);
    }
  }

  return (
    <OnboardingShell step={3} timeLabel="Last step" contentWidth="medium">
      <div className="flex flex-col gap-5 py-2">
        <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
          Who’s in your orbit?
        </h1>
        <p className="m-0 type-body-lg text-muted-foreground">
          Add your person’s birth details to see your match. They don’t need to join, or even know
          about OrbitUs.
        </p>

        <fieldset
          aria-label="Who’s in your orbit"
          className="m-0 grid grid-cols-1 gap-4 border-0 p-0 md:grid-cols-2"
        >
          <button
            type="button"
            aria-pressed={partnerMode === "add"}
            onClick={() => setPartnerMode("add")}
            className={cn(
              "pressable hover-lift flex cursor-pointer flex-col gap-2.5 rounded-lg bg-saffron-tint p-6 text-left text-foreground",
              partnerMode === "add" ? "border-2 border-primary" : "border border-border",
            )}
          >
            <span className="flex items-center justify-between">
              <span className="flex size-12 items-center justify-center rounded-md bg-card">
                <Heart className="size-5.5 shrink-0" aria-hidden="true" />
              </span>
              <span
                className={cn(
                  "flex size-6 items-center justify-center rounded-full",
                  partnerMode === "add"
                    ? "bg-primary text-primary-foreground"
                    : "border-2 border-input bg-card",
                )}
              >
                {partnerMode === "add" ? (
                  <Check className="size-3.5 stroke-3" aria-hidden="true" />
                ) : null}
              </span>
            </span>

            <span className="mt-1.5 font-display type-title-2 text-foreground">Add my person</span>
            <span className="type-body text-foreground">
              Nickname, birth date, time and city. Your match is ready straight away.
            </span>
            <span className="flex items-center gap-2 text-sm leading-5 text-foreground">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              Daily readings for you two
            </span>
            <span className="flex items-center gap-2 text-sm leading-5 text-foreground">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              Invite them later, if you like
            </span>
          </button>

          <button
            type="button"
            aria-pressed={partnerMode === "solo"}
            onClick={() => setPartnerMode("solo")}
            className={cn(
              "pressable hover-lift flex cursor-pointer flex-col gap-2.5 rounded-lg bg-chandra-tint p-6 text-left text-foreground",
              partnerMode === "solo" ? "border-2 border-primary" : "border border-border",
            )}
          >
            <span className="flex items-center justify-between">
              <span className="flex size-12 items-center justify-center rounded-md bg-card">
                <Sun className="size-5.5 shrink-0" aria-hidden="true" />
              </span>
              <span
                className={cn(
                  "flex size-6 items-center justify-center rounded-full",
                  partnerMode === "solo"
                    ? "bg-primary text-primary-foreground"
                    : "border-2 border-input bg-card",
                )}
              >
                {partnerMode === "solo" ? (
                  <Check className="size-3.5 stroke-3" aria-hidden="true" />
                ) : null}
              </span>
            </span>

            <span className="mt-1.5 font-display type-title-2 text-foreground">
              Just me for now
            </span>
            <span className="type-body text-foreground">
              Your own daily reading, Guru and journal. Add someone whenever you like.
            </span>
            <span className="flex items-center gap-2 text-sm leading-5 text-foreground">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              Everything works solo
            </span>
            <span className="flex items-center gap-2 text-sm leading-5 text-foreground">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              Nothing is missing
            </span>
          </button>
        </fieldset>

        <p className="m-0 flex items-center gap-2 text-sm leading-5 text-muted-foreground">
          <Share className="size-4 shrink-0" aria-hidden="true" />
          Want them on OrbitUs too? You can send an invite after your match, but it’s never
          required.
        </p>

        <div className="flex items-center gap-3 pt-2">
          <Link
            href="/onboarding/reading"
            className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground no-underline hover:text-foreground"
          >
            <ChevronLeft className="size-4 shrink-0" aria-hidden="true" />
            Back
          </Link>
          <span className="flex-1" />
          <Button size="lg" onClick={handleContinue}>
            Continue
          </Button>
        </div>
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
              onClick={async () => {
                setSoloModalOpen(false);
                await finishOnboarding();
                router.push("/onboarding/notify");
              }}
            >
              Continue solo
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="w-full"
              onClick={() => {
                setSoloModalOpen(false);
                router.push("/onboarding/partner/invite");
              }}
            >
              Invite partner
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </OnboardingShell>
  );
}

export default function PartnerChoicePage() {
  return (
    <Suspense>
      <PartnerChoiceContent />
    </Suspense>
  );
}
