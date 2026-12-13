"use client";

import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { HeroSky } from "@repo/ui/hero-sky";
import { cn } from "@repo/ui/lib/cn";
import { usePrefersReducedMotion } from "@repo/ui/motion";
import { Notice } from "@repo/ui/notice";
import { SuryaChandra } from "@repo/ui/surya-chandra";
import { AlertTriangle, CheckCircle2, ChevronLeft, RotateCw } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { MOCK_CHART_RESULT, useOnboarding } from "@/lib/mock-onboarding";
import { dobToIso } from "@/lib/onboarding/format";

type ChartViewState = "computing" | "ready" | "error" | "ambiguous";

function ambiguousOptions(time: string) {
  const shown = time.replace(/\s?(AM|PM)$/i, "") || "06:20";
  return [
    { id: "local", label: `${shown} local time`, note: "Most likely" },
    { id: "standard", label: `${shown} standard time`, note: "Before the change" },
    { id: "approx", label: "Not sure", note: "We’ll mark it approximate" },
  ] as const;
}

/** "11 / 04 / 1997" -> "11 April 1997". */
function longDate(dob: string): string {
  const iso = dobToIso(dob);
  if (!iso) return "the day you were born";
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function ChartContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefersReduced = usePrefersReducedMotion();
  const { userBirth } = useOnboarding();

  const paramState = searchParams.get("state") as ChartViewState | null;
  const [view, setView] = useState<ChartViewState>(paramState ?? "computing");
  const [ambiguousChoice, setAmbiguousChoice] = useState<string>("local");

  useEffect(() => {
    if (view !== "computing" || paramState === "computing") return;
    const delay = prefersReduced ? 350 : 1200;
    const id = window.setTimeout(() => setView("ready"), delay);
    return () => window.clearTimeout(id);
  }, [view, paramState, prefersReduced]);

  if (view === "ambiguous") {
    return (
      <OnboardingShell
        step={2}
        timeLabel="About a minute left"
        companion={{
          pose: "worried",
          notes: [
            {
              title: "Why this matters",
              body: "An hour can move your Lagna. Your Moon sign usually stays the same, and we’ll tell you if it doesn’t.",
            },
          ],
        }}
      >
        <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
          Quick check on the time
        </h1>
        <p className="m-0 type-body-lg text-muted-foreground">
          Your birth place had a clock change near that hour. Which did your certificate mean?
        </p>

        <fieldset aria-label="Time zone choice" className="m-0 flex flex-col gap-2 border-0 p-0">
          {ambiguousOptions(userBirth.time).map((opt) => {
            const checked = ambiguousChoice === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={checked}
                onClick={() => setAmbiguousChoice(opt.id)}
                className={cn(
                  "pressable flex cursor-pointer items-center justify-between rounded-md bg-card px-4.5 py-4 text-left text-base text-foreground",
                  checked ? "border-2 border-primary" : "border border-border hover:bg-muted/40",
                )}
              >
                <span className="font-semibold">{opt.label}</span>
                <span className="text-muted-foreground">{opt.note}</span>
              </button>
            );
          })}
        </fieldset>

        <div className="flex items-center gap-3 pt-2">
          <Link
            href="/onboarding/birth"
            className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground no-underline hover:text-foreground"
          >
            <ChevronLeft className="size-4 shrink-0" aria-hidden="true" />
            Back
          </Link>
          <span className="flex-1" />
          <Button size="lg" onClick={() => setView("computing")}>
            Continue
          </Button>
        </div>
      </OnboardingShell>
    );
  }

  if (view === "error") {
    return (
      <OnboardingShell step={3} timeLabel="Under a minute left" contentWidth="narrow">
        <div className="flex min-h-120 flex-col items-center justify-center gap-4 text-center">
          <span className="flex size-18 items-center justify-center rounded-full bg-sindoor-tint text-destructive">
            <AlertTriangle className="size-8" aria-hidden="true" />
          </span>
          <div className="flex flex-col items-center gap-2">
            <h1 className="m-0 font-display type-title-2 text-foreground">
              We couldn’t make your chart
            </h1>
            <p className="m-0 max-w-md type-body text-muted-foreground">
              Our sky engine didn’t answer. Your birth details are saved, so this is one click.
            </p>
          </div>
          <Button size="lg" onClick={() => setView("computing")}>
            Try again
            <RotateCw className="size-4.5" aria-hidden="true" />
          </Button>
          <span className="type-meta text-muted-foreground">Error code CH-503</span>
        </div>
      </OnboardingShell>
    );
  }

  if (view === "computing") {
    return (
      <OnboardingShell step={3} timeLabel="Under a minute left" contentWidth="narrow">
        <div className="flex flex-col items-center gap-6 pt-12 text-center">
          <div role="img" aria-label="Loading" className="relative size-40">
            <span className="absolute inset-0 rounded-full border-2 border-dashed border-input" />
            <span className="absolute top-15.5 left-15.5 size-9 rounded-full bg-hero outline-8 outline-saffron-tint" />
            <span className="animate-orbit-spin absolute inset-0">
              <span className="absolute -top-2.5 left-17.5 size-4.5 rounded-full bg-chandra shadow-card" />
            </span>
          </div>

          <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
            Reading the sky on {longDate(userBirth.dob)}
          </h1>

          <div className="flex flex-col items-start gap-3.5 text-left">
            <div className="flex items-center gap-2.5 text-base font-medium text-foreground">
              <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden="true" />
              <span>Found {userBirth.place.split(",")[0] || "Kochi"}, time zone IST</span>
            </div>
            <div className="flex items-center gap-2.5 text-base font-medium text-foreground">
              <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden="true" />
              <span>
                Placed the Moon: {MOCK_CHART_RESULT.nakshatra}, pada {MOCK_CHART_RESULT.pada}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-base font-medium text-foreground">
              <span
                aria-hidden="true"
                className="inline-block size-4.5 shrink-0 animate-spin rounded-full border-2 border-primary border-r-transparent"
              />
              <span>Working out your Lagna</span>
            </div>
            <div className="flex items-center gap-2.5 text-base text-muted-foreground">
              <span
                aria-hidden="true"
                className="m-0.5 inline-block size-4.5 shrink-0 rounded-full border-2 border-input"
              />
              <span>Writing your first reading</span>
            </div>
          </div>

          <span className="type-meta text-muted-foreground">Usually under 10 seconds</span>
        </div>
      </OnboardingShell>
    );
  }

  return (
    <OnboardingShell step="done" timeLabel="Your chart is ready" contentWidth="medium">
      <div className="flex flex-col gap-5 py-2 animate-surface-enter">
        <HeroSky className="min-h-75 rounded-xl">
          <div className="relative flex flex-1 flex-col justify-between gap-6 p-8 md:flex-row md:items-center md:p-9">
            <div className="flex max-w-105 flex-col items-start gap-2">
              <Badge variant="secondary">From your chart</Badge>
              <span className="mt-1.5 text-sm font-semibold text-card-foreground">
                Moon in {MOCK_CHART_RESULT.nakshatra}
              </span>
              <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-card-foreground">
                {MOCK_CHART_RESULT.headline}
              </h1>
              <span className="text-base leading-6 text-card-foreground/90">
                {MOCK_CHART_RESULT.summary}
              </span>
            </div>

            <div className="shrink-0 self-center">
              <SuryaChandra pose="together" variant="night" width={200} height={124} />
            </div>
          </div>
        </HeroSky>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Card className="flex flex-col gap-0.5 p-4.5 shadow-none">
            <span className="type-meta text-muted-foreground">Moon sign</span>
            <span className="font-display text-2xl font-semibold text-foreground">
              {MOCK_CHART_RESULT.moonSign}
            </span>
          </Card>
          <Card className="flex flex-col gap-0.5 p-4.5 shadow-none">
            <span className="type-meta text-muted-foreground">Lagna</span>
            <span className="font-display text-2xl font-semibold text-foreground">
              {MOCK_CHART_RESULT.lagna}
            </span>
          </Card>
          <Card className="flex flex-col gap-0.5 p-4.5 shadow-none">
            <span className="type-meta text-muted-foreground">Manglik</span>
            <span className="font-display text-2xl font-semibold text-foreground">
              {MOCK_CHART_RESULT.manglik}
            </span>
          </Card>
        </div>

        <Notice variant="guidance" title="Guidance, not a verdict">
          Astrology here is a lens for talking, not a rule for your life.
        </Notice>

        <div className="flex items-center gap-3 pt-2">
          <span className="flex-1" />
          <Button
            variant="ghost"
            size="lg"
            onClick={() => router.push("/onboarding/partner?confirm=solo")}
          >
            Skip for now
          </Button>
          <Button size="lg" onClick={() => router.push("/onboarding/partner")}>
            Now add your partner
          </Button>
        </div>
      </div>
    </OnboardingShell>
  );
}

export default function ChartPage() {
  return (
    <Suspense>
      <ChartContent />
    </Suspense>
  );
}
