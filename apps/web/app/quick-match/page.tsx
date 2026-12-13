"use client";

import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Input } from "@repo/ui/input";
import { cn } from "@repo/ui/lib/cn";
import { OrbitLogo } from "@repo/ui/orbit-logo";
import { SuryaChandra } from "@repo/ui/surya-chandra";
import { Calendar, CheckCircle2, Clock, Heart, Lock, MapPin } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId } from "react";
import { type BirthDetails, type LensSelection, useOnboarding } from "@/lib/mock-onboarding";

function PersonBirthCard({
  initial,
  title,
  badgeClass,
  value,
  onChange,
  unknownLabel,
  namePlaceholder,
}: {
  initial: string;
  title: string;
  badgeClass: string;
  value: BirthDetails;
  onChange: (next: BirthDetails) => void;
  unknownLabel: string;
  namePlaceholder: string;
}) {
  const baseId = useId();
  const nameId = `${baseId}-name`;
  const dobId = `${baseId}-dob`;
  const timeId = `${baseId}-time`;
  const placeId = `${baseId}-place`;

  return (
    <Card className="flex flex-1 flex-col gap-4.5 rounded-xl p-7">
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "inline-flex size-10 shrink-0 items-center justify-center rounded-full text-base font-bold text-foreground",
            badgeClass,
          )}
        >
          {value.name.trim()[0]?.toUpperCase() || initial}
        </span>
        <h2 className="m-0 font-display type-title-3 text-foreground">{title}</h2>
      </div>

      <label htmlFor={nameId} className="flex flex-col gap-1.5">
        <span className="text-sm leading-5 font-semibold text-foreground">
          First name or nickname
        </span>
        <Input
          id={nameId}
          value={value.name}
          placeholder={namePlaceholder}
          onChange={(e) => onChange({ ...value, name: e.target.value })}
        />
      </label>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label htmlFor={dobId} className="flex flex-col gap-1.5">
          <span className="text-sm leading-5 font-semibold text-foreground">Date of birth</span>
          <span className="relative block">
            <Calendar
              className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id={dobId}
              value={value.dob}
              placeholder="DD / MM / YYYY"
              onChange={(e) => onChange({ ...value, dob: e.target.value })}
              className="pl-11"
            />
          </span>
        </label>

        <label htmlFor={timeId} className="flex flex-col gap-1.5">
          <span className="text-sm leading-5 font-semibold text-foreground">Time of birth</span>
          <span className="relative block">
            <Clock
              className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id={timeId}
              value={value.time}
              placeholder="Optional"
              onChange={(e) => onChange({ ...value, time: e.target.value })}
              className="pl-11"
            />
          </span>
        </label>
      </div>

      <button
        type="button"
        onClick={() => onChange({ ...value, time: "", approxTimeLabel: "Unknown" })}
        className="-mt-2 cursor-pointer self-end text-sm font-semibold text-primary hover:underline"
      >
        {unknownLabel}
      </button>

      <label htmlFor={placeId} className="flex flex-col gap-1.5">
        <span className="text-sm leading-5 font-semibold text-foreground">City of birth</span>
        <span className="relative block">
          <MapPin
            className="pointer-events-none absolute top-3.5 left-3.5 size-5 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id={placeId}
            value={value.place}
            placeholder="Start typing a town or city"
            onChange={(e) => onChange({ ...value, place: e.target.value })}
            className="pl-11"
          />
        </span>
      </label>
    </Card>
  );
}

export default function QuickCheckPage() {
  const router = useRouter();
  const { quickYou, setQuickYou, quickThem, setQuickThem, quickLenses, setQuickLenses } =
    useOnboarding();

  function toggleLens(key: keyof LensSelection) {
    setQuickLenses({ ...quickLenses, [key]: !quickLenses[key] });
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="flex h-18 shrink-0 items-center justify-between border-b border-border bg-background px-6 lg:px-8">
        <Link href="/welcome" className="inline-flex items-center no-underline">
          <OrbitLogo size="sm" />
        </Link>

        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-muted-foreground sm:inline">
            Already on OrbitUs?
          </span>
          <Button asChild variant="outline" size="default">
            <Link href="/welcome">Sign in</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-280 flex-1 flex-col gap-7 px-6 pt-10 pb-12 lg:px-0 lg:pt-12">
        <div className="flex items-end justify-between gap-8">
          <div className="flex max-w-155 flex-col gap-2.5">
            <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
              Check a match in a minute
            </h1>
            <p className="m-0 type-body-lg text-muted-foreground">
              Two birth dates are enough to start. Add birth time and city for the full picture.
            </p>
          </div>

          <div className="hidden shrink-0 md:block">
            <SuryaChandra pose="together" variant="day" width={208} height={130} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <PersonBirthCard
            initial="M"
            title="You"
            badgeClass="bg-saffron-tint"
            value={quickYou}
            onChange={setQuickYou}
            unknownLabel="I don’t know my birth time"
            namePlaceholder="Meera"
          />
          <PersonBirthCard
            initial="A"
            title="Them"
            badgeClass="bg-chandra-tint"
            value={quickThem}
            onChange={setQuickThem}
            unknownLabel="They don’t know their birth time"
            namePlaceholder="Arjun"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="mr-1 text-sm font-semibold text-foreground">Show me</span>

            <button
              type="button"
              aria-pressed={quickLenses.vedic}
              onClick={() => toggleLens("vedic")}
              className={cn(
                "pressable inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold",
                quickLenses.vedic
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-card text-foreground",
              )}
            >
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              Vedic Kundli
            </button>

            <button
              type="button"
              aria-pressed={quickLenses.western}
              onClick={() => toggleLens("western")}
              className={cn(
                "pressable inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold",
                quickLenses.western
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-card text-foreground",
              )}
            >
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              Western zodiac
            </button>

            <button
              type="button"
              aria-pressed={quickLenses.health}
              onClick={() => toggleLens("health")}
              className={cn(
                "pressable inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold",
                quickLenses.health
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-input bg-card text-foreground",
              )}
            >
              <Heart className="size-4 shrink-0" aria-hidden="true" />
              Relationship health
            </button>
          </div>

          <Button
            size="lg"
            className="h-13 px-7"
            onClick={() => router.push("/quick-match/result")}
          >
            See our match
          </Button>
        </div>

        <p className="m-0 flex items-center gap-2 type-meta text-muted-foreground">
          <Lock className="size-3.5 shrink-0" aria-hidden="true" />
          No account needed. We use these details only to work out this match and keep nothing
          unless you save it. For adults 18 and over.
        </p>
      </main>
    </div>
  );
}
