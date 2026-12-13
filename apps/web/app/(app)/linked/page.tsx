"use client";

import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { SuryaChandra } from "@repo/ui/surya-chandra";
import Link from "next/link";
import { useOnboarding } from "@/lib/mock-onboarding";

export default function LinkedPage() {
  const { userBirth, partnerBirth } = useOnboarding();
  const userName = userBirth.name.trim() || "Meera";
  const partnerName = partnerBirth.name.trim() || "Arjun";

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
        {userName} and {partnerName} are linked. Your first match is ready.
      </p>

      <Card className="p-5 shadow-none">
        <div className="flex items-center gap-4">
          <svg
            width="72"
            height="72"
            viewBox="0 0 72 72"
            role="img"
            aria-label="25 of 36"
            className="shrink-0"
          >
            <circle
              cx="36"
              cy="36"
              r="31"
              fill="none"
              strokeWidth="8"
              className="stroke-secondary"
            />
            <circle
              cx="36"
              cy="36"
              r="31"
              fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="194.8"
              strokeDashoffset="59.5"
              transform="rotate(-90 36 36)"
              className="stroke-primary"
            />
            <text
              x="36"
              y="46.1"
              textAnchor="middle"
              className="fill-foreground font-numeral text-3xl"
            >
              25
            </text>
          </svg>
          <div className="flex flex-col text-left">
            <span className="text-lg font-semibold text-foreground">25 of 36 gunas</span>
            <span className="text-muted-foreground">A good match. Strong in temperament.</span>
          </div>
        </div>
      </Card>

      <Button asChild size="lg">
        <Link href="/today">See our match</Link>
      </Button>
    </div>
  );
}
