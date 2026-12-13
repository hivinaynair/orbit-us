"use client";

import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Notice } from "@repo/ui/notice";
import Link from "next/link";
import { useOnboarding } from "@/lib/mock-onboarding";

export default function PartnerCorrectedPage() {
  const { partnerBirth } = useOnboarding();
  const partnerName = partnerBirth.name.trim() || "Arjun";

  return (
    <div className="flex flex-col gap-5 animate-surface-enter">
      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        Match
      </h1>

      <Notice variant="guidance" title={`${partnerName} updated their birth time`}>
        It’s now 10:40 PM. Your Guna Milan stays at 25 of 36.
      </Notice>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
        <Card className="p-7 shadow-none">
          <div className="flex items-center gap-5">
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              role="img"
              aria-label="24 of 36"
              className="shrink-0"
            >
              <circle
                cx="60"
                cy="60"
                r="53.5"
                fill="none"
                strokeWidth="11"
                className="stroke-secondary"
              />
              <circle
                cx="60"
                cy="60"
                r="53.5"
                fill="none"
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray="336.2"
                strokeDashoffset="102.7"
                transform="rotate(-90 60 60)"
                className="stroke-primary"
              />
              <text
                x="60"
                y="77.3"
                textAnchor="middle"
                className="fill-foreground font-numeral text-5xl"
              >
                25
              </text>
            </svg>
            <div className="flex flex-col gap-1">
              <h2 className="m-0 font-display text-3xl leading-8 font-semibold text-foreground">
                Still a good match
              </h2>
              <span className="text-muted-foreground">
                The Moon is in Hasta either way. Only Lagna-based checks changed.
              </span>
            </div>
          </div>
        </Card>

        <Card className="flex flex-col gap-2.5 p-6 shadow-none">
          <h2 className="m-0 font-sans text-base leading-6 font-semibold text-foreground">
            What changed
          </h2>
          <div className="flex justify-between">
            <span>Manglik ({partnerName})</span>
            <span className="font-semibold">No → cancelled</span>
          </div>
          <div className="flex justify-between">
            <span>Lagna ({partnerName})</span>
            <span className="font-semibold">Aries → Pisces</span>
          </div>
          <div className="pt-1">
            <Button asChild variant="outline" size="sm">
              <Link href="/today">See the full match</Link>
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
