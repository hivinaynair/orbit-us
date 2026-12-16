"use client";

import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@repo/ui/dialog";
import { usePrefersReducedMotion } from "@repo/ui/motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { preload } from "react-dom";
import { sharpenBirth } from "@/app/onboarding/actions";
import { WelcomeForm } from "@/app/welcome/welcome-form";
import { BirthFields } from "@/components/onboarding/birth-fields";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { type BirthDetails, EMPTY_BIRTH } from "@/lib/mock-onboarding";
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
  birth,
  isAnonymous,
  googleEnabled,
  phoneEnabled,
}: {
  reading: Reading;
  birth: BirthDetails | null;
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

  // Fetch the companion art while the chart is computing so the card isn't empty after.
  preload("/illustrations/surya-chandra-reading-night.svg", { as: "image" });

  const [sharpenOpen, setSharpenOpen] = useState(false);
  // "No idea at all" isn't worth showing back in a box that asks for the time.
  const [sharpenDraft, setSharpenDraft] = useState<BirthDetails>(() =>
    birth && birth.approxTimeLabel === "No idea at all"
      ? { ...birth, approxTimeLabel: null }
      : (birth ?? EMPTY_BIRTH),
  );
  const [sharpenSaving, setSharpenSaving] = useState(false);
  const [sharpenError, setSharpenError] = useState<string | null>(null);
  const sharpenPlaceUnpicked = sharpenDraft.place.trim().length > 0 && !sharpenDraft.placeSelected;

  async function handleSharpen() {
    setSharpenSaving(true);
    setSharpenError(null);
    const result = await sharpenBirth({
      time: sharpenDraft.time,
      approxTimeLabel: sharpenDraft.approxTimeLabel,
      placeId: sharpenDraft.placeSelected ? sharpenDraft.placeId : null,
    });
    setSharpenSaving(false);
    if (!result.ok) {
      setSharpenError(result.error);
      return;
    }
    setSharpenOpen(false);
    router.refresh();
  }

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
        pose: "reading",
        notes: [
          {
            title: "Made from your birthday",
            body: "Your date gives your Moon sign. Your birth time narrows it to one nakshatra and adds your Lagna.",
          },
          {
            title: "New every morning",
            body: "Today has a fresh reading from your chart and the sky.",
          },
        ],
      }}
    >
      <Badge variant="secondary" className="w-fit">
        From your charts today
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
              : !reading.exact && naks.length === 1
                ? "Pada needs an exact time"
                : ""}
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
        <button
          type="button"
          onClick={() => setSharpenOpen(true)}
          className="inline-flex min-h-11 w-fit cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-sm font-semibold text-primary hover:underline"
        >
          {reading.exact
            ? "Add your birth place for your Lagna"
            : "Add your birth time for a sharper reading"}
          <ArrowRight className="size-4" aria-hidden="true" />
        </button>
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

      <Dialog open={sharpenOpen} onOpenChange={setSharpenOpen}>
        <DialogContent className="max-w-115">
          <DialogHeader>
            <DialogTitle>Sharpen your reading</DialogTitle>
            <DialogDescription>
              Time and place settle your nakshatra and add your Lagna. Your reading updates straight
              away.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-5 pt-4">
            <BirthFields
              variant="timePlace"
              value={sharpenDraft}
              onChange={setSharpenDraft}
              nameLabel="Your first name"
              timeHint="From your birth certificate if you have it."
              unknownTimeLinkLabel="I only know roughly"
              placeError={
                sharpenPlaceUnpicked ? "Pick a place from the list, or clear it to skip." : null
              }
            />
            {sharpenError ? (
              <span role="alert" className="type-meta text-destructive">
                {sharpenError}
              </span>
            ) : null}
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setSharpenOpen(false)}>
              Not now
            </Button>
            <Button
              disabled={sharpenSaving || sharpenPlaceUnpicked}
              aria-busy={sharpenSaving || undefined}
              onClick={handleSharpen}
            >
              Update my reading
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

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
