"use client";

import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { OrbitLogo } from "@repo/ui/orbit-logo";
import { Bell } from "lucide-react";
import { useRouter } from "next/navigation";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { useOnboarding } from "@/lib/mock-onboarding";

export default function NotifyPage() {
  const router = useRouter();
  const { partnerBirth } = useOnboarding();
  const partnerName = partnerBirth.name.trim();

  return (
    <OnboardingShell
      step="done"
      timeLabel="All set"
      companion={{
        pose: "sleeping",
        notes: [
          {
            title: "Your browser will ask next",
            body: "Click Allow in the box that appears near the address bar. You can change this any time in You › Reminders.",
          },
        ],
      }}
    >
      <span className="flex size-22 items-center justify-center rounded-full bg-saffron-tint text-foreground">
        <Bell className="size-10" aria-hidden="true" />
      </span>

      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        One gentle nudge a day
      </h1>
      <p className="m-0 type-body-lg text-muted-foreground">
        Your reading at sunrise
        {partnerName
          ? `, and a note when ${partnerName} finishes their orbit`
          : ", and a note if your partner joins"}
        . Never more than 2 a day.
      </p>

      <Card className="p-4">
        <div className="flex items-start gap-3">
          <OrbitLogo variant="mark" size="md" />
          <div className="flex flex-col gap-0.5">
            <span className="font-semibold text-foreground">OrbitUs · 7:00 AM</span>
            <span className="text-sm leading-5 text-muted-foreground">
              Moon in Rohini today. A good day to plan, not to decide.
            </span>
          </div>
        </div>
      </Card>

      <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap">
        <Button size="lg" className="px-4" onClick={() => router.push("/today")}>
          <Bell className="size-4.5" aria-hidden="true" />
          Turn on browser notifications
        </Button>
        <Button variant="outline" size="lg" className="px-4" onClick={() => router.push("/today")}>
          Email me instead
        </Button>
        <Button variant="ghost" size="lg" className="px-3" onClick={() => router.push("/today")}>
          Maybe later
        </Button>
      </div>
    </OnboardingShell>
  );
}
