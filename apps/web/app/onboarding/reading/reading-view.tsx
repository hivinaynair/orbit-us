"use client";

import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Dialog, DialogContent } from "@repo/ui/dialog";
import { usePrefersReducedMotion } from "@repo/ui/motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { WelcomeForm } from "@/app/welcome/welcome-form";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import type { Reading } from "@/lib/onboarding/reading";

/** "1997-04-11" -> "11 April 1997". */
function longDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function joinOr(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} or ${items.at(-1)}`;
}

const MANGLIK_LABEL = {
  none: "No",
  mild: "Mild",
  strong: "Yes",
  cancelled: "Cancelled",
} as const;

export function ReadingView({
  reading,
  isAnonymous,
  googleEnabled,
  phoneEnabled,
}: {
  reading: Reading;
  isAnonymous: boolean;
  googleEnabled: boolean;
  phoneEnabled: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefersReduced = usePrefersReducedMotion();
  const [computing, setComputing] = useState(
    searchParams.get("state") === "computing" || !searchParams.get("save"),
  );
  const [saveTo, setSaveTo] = useState<string | null>(
    searchParams.get("save") && isAnonymous ? "/onboarding/partner" : null,
  );

  useEffect(() => {
    if (!computing || searchParams.get("state") === "computing") return;
    const id = window.setTimeout(() => setComputing(false), prefersReduced ? 300 : 1400);
    return () => window.clearTimeout(id);
  }, [computing, prefersReduced, searchParams]);

  const moon = reading.moonSigns.map((s) => s.sign);
  const naks = reading.nakshatras.slice(0, 3).map((n) => n.name);
  const where = reading.placeLabel ? reading.placeLabel.split(",")[0] : null;

  function go(next: string) {
    if (isAnonymous) setSaveTo(next);
    else router.push(next);
  }

  if (computing) {
    return (
      <OnboardingShell step={2} timeLabel="Under a minute left" contentWidth="narrow">
        <div className="flex flex-col items-center gap-6 text-center" aria-live="polite">
          <div role="img" aria-label="Working out your chart" className="relative size-40">
            <span className="absolute inset-0 rounded-full border-2 border-dashed border-input" />
            <span className="absolute top-15.5 left-15.5 size-9 rounded-full bg-hero outline-8 outline-saffron-tint" />
            <span className="animate-orbit-spin absolute inset-0">
              <span className="absolute -top-2.5 left-17.5 size-4.5 rounded-full bg-chandra shadow-card" />
            </span>
          </div>
          <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
            Reading the sky on {longDate(reading.birthDate)}
          </h1>
          <ul className="m-0 flex list-none flex-col items-start gap-3.5 p-0 text-left">
            <li className="flex items-center gap-2.5 text-base font-medium text-foreground">
              <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden="true" />
              {where ? `Found ${where}, with its time zone` : "Using Indian time"}
            </li>
            <li className="flex items-center gap-2.5 text-base font-medium text-foreground">
              <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden="true" />
              Placed the Moon in {moon[0]}
            </li>
            <li className="flex items-center gap-2.5 text-base font-medium text-foreground">
              <span
                aria-hidden="true"
                className="inline-block size-4.5 shrink-0 animate-spin rounded-full border-2 border-primary border-r-transparent"
              />
              Writing your first reading
            </li>
          </ul>
        </div>
      </OnboardingShell>
    );
  }

  return (
    <OnboardingShell
      step={2}
      timeLabel="Your chart is ready"
      companion={{
        pose: "together",
        notes: [
          {
            title: "Made from your birthday",
            body: "Your date gives your Moon sign. Your birth time narrows it to one nakshatra and, with the place, adds your Lagna.",
          },
          {
            title: "New every morning",
            body: "Today has a fresh reading from your chart and the sky.",
          },
        ],
      }}
    >
      <Badge variant="secondary" className="w-fit">
        From your chart
      </Badge>
      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        {reading.firstName ? `${reading.firstName}, your` : "Your"} Moon is in {joinOr(moon)}
      </h1>
      <p className="m-0 type-body-lg text-muted-foreground">{reading.line}</p>

      <div
        className={`grid grid-cols-1 gap-3 ${reading.lagna ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
      >
        <Card className="flex flex-col gap-0.5 p-4.5 shadow-none">
          <span className="type-meta text-muted-foreground">Moon sign</span>
          <span className="font-display text-2xl font-semibold text-foreground">
            {joinOr(reading.moonSigns.map((s) => `${s.sign}`))}
          </span>
          <span className="type-meta text-muted-foreground">
            {joinOr(reading.moonSigns.map((s) => s.rashi))}
          </span>
        </Card>
        <Card className="flex flex-col gap-0.5 p-4.5 shadow-none">
          <span className="type-meta text-muted-foreground">Nakshatra</span>
          <span className="font-display text-2xl font-semibold text-foreground">
            {joinOr(naks)}
          </span>
          <span className="type-meta text-muted-foreground">
            {reading.pada
              ? `Pada ${reading.pada}`
              : reading.exact
                ? ""
                : "Add your birth time to narrow it"}
          </span>
        </Card>
        {reading.lagna ? (
          <Card className="flex flex-col gap-0.5 p-4.5 shadow-none">
            <span className="type-meta text-muted-foreground">Lagna</span>
            <span className="font-display text-2xl font-semibold text-foreground">
              {reading.lagna.sign}
            </span>
            <span className="type-meta text-muted-foreground">
              {reading.lagna.rashi}
              {reading.manglik ? ` · Manglik: ${MANGLIK_LABEL[reading.manglik]}` : ""}
            </span>
          </Card>
        ) : null}
      </div>

      {!reading.exact || !reading.lagna ? (
        <Link
          href="/onboarding/birthday"
          className="inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-semibold text-primary no-underline hover:underline"
        >
          {reading.exact
            ? "Add your birth place for your Lagna"
            : "Add your birth time for a sharper reading"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      ) : null}
      {reading.tzAssumed && reading.exact ? (
        <p className="m-0 type-meta text-muted-foreground">
          We assumed Indian time since no place was given.
        </p>
      ) : null}

      <div className="flex items-center gap-3 pt-2">
        <span className="flex-1" />
        <Button variant="ghost" size="lg" onClick={() => go("/onboarding/partner/details")}>
          Add your partner
        </Button>
        <Button size="lg" onClick={() => go("/onboarding/partner")}>
          Continue
        </Button>
      </div>

      <Dialog open={saveTo !== null} onOpenChange={(open) => !open && setSaveTo(null)}>
        <DialogContent className="max-w-120">
          {saveTo ? (
            <WelcomeForm
              mode="save"
              returnTo={saveTo}
              googleEnabled={googleEnabled}
              phoneEnabled={phoneEnabled}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </OnboardingShell>
  );
}
