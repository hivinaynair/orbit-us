"use client";

import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { cn } from "@repo/ui/lib/cn";
import { OrbitLogo } from "@repo/ui/orbit-logo";
import { CheckCircle2, Heart, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BirthFields } from "@/components/onboarding/birth-fields";
import {
  type BirthDetails,
  type LensSelection,
  useOnboarding,
  validateBirthDate,
} from "@/lib/mock-onboarding";
import { dobComplete } from "@/lib/onboarding/format";
import { runQuickMatch } from "./actions";

function PersonBirthCard({
  initial,
  title,
  badgeClass,
  value,
  onChange,
  unknownLabel,
  namePlaceholder,
  error,
}: {
  initial: string;
  title: string;
  badgeClass: string;
  value: BirthDetails;
  onChange: (next: BirthDetails) => void;
  unknownLabel: string;
  namePlaceholder: string;
  error: string | null;
}) {
  const [dobTouched, setDobTouched] = useState(false);
  const dob = validateBirthDate(value.dob);
  const showDob = value.dob.trim().length > 0 && (dobTouched || dobComplete(value.dob));
  const placeUnpicked = value.place.trim().length > 0 && !value.placeSelected;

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

      <BirthFields
        value={value}
        onChange={onChange}
        nameLabel="First name or nickname"
        namePlaceholder={namePlaceholder}
        timeHint=""
        timePlaceholder="Optional"
        unknownTimeLinkLabel={unknownLabel}
        placeLabel="City of birth"
        dobError={showDob ? dob.error : null}
        onDobBlur={() => setDobTouched(true)}
        placeError={placeUnpicked ? "Pick the city from the list, or clear it." : null}
      />

      {error ? (
        <span role="alert" className="type-meta text-destructive">
          {error}
        </span>
      ) : null}
    </Card>
  );
}

export default function QuickCheckPage() {
  const router = useRouter();
  const {
    quickYou,
    setQuickYou,
    quickThem,
    setQuickThem,
    quickLenses,
    setQuickLenses,
    setQuickResult,
  } = useOnboarding();
  const [checking, setChecking] = useState(false);
  const [errors, setErrors] = useState<{ you: string | null; them: string | null }>({
    you: null,
    them: null,
  });
  const [failed, setFailed] = useState(false);

  const youDob = validateBirthDate(quickYou.dob);
  const themDob = validateBirthDate(quickThem.dob);
  const ready =
    quickYou.name.trim().length > 0 &&
    quickThem.name.trim().length > 0 &&
    youDob.valid &&
    themDob.valid &&
    !(quickYou.place.trim() && !quickYou.placeSelected) &&
    !(quickThem.place.trim() && !quickThem.placeSelected);

  function person(p: BirthDetails) {
    return {
      name: p.name,
      dob: p.dob,
      time: p.time,
      approxTimeLabel: p.approxTimeLabel,
      place: p.placeSelected ? p.place : "",
      placeId: p.placeSelected ? p.placeId : null,
    };
  }

  async function handleSee() {
    setChecking(true);
    setFailed(false);
    try {
      const res = await runQuickMatch(person(quickYou), person(quickThem));
      if (!res.ok) {
        setErrors({ you: res.you, them: res.them });
        setChecking(false);
        return;
      }
      setErrors({ you: null, them: null });
      setQuickResult(res.result);
      router.push("/quick-match/result");
    } catch {
      setFailed(true);
      setChecking(false);
    }
  }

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
            {/* A softer halo than the shared art: the board keeps this corner quiet. */}
            <img
              src="/illustrations/surya-chandra-soft-day.svg"
              alt=""
              width={208}
              height={130}
              className="block h-auto max-w-full select-none"
            />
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
            error={errors.you}
          />
          <PersonBirthCard
            initial="A"
            title="Them"
            badgeClass="bg-chandra-tint"
            value={quickThem}
            onChange={setQuickThem}
            unknownLabel="They don’t know their birth time"
            namePlaceholder="Arjun"
            error={errors.them}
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

          <div className="flex flex-col items-end gap-1.5">
            <Button
              size="lg"
              className="h-13 px-7"
              disabled={!ready || checking}
              aria-busy={checking || undefined}
              onClick={handleSee}
            >
              {checking ? "Working it out" : "See our match"}
            </Button>
            {failed ? (
              <span role="alert" className="type-meta text-destructive">
                We couldn’t work it out. Check your connection and try again.
              </span>
            ) : null}
          </div>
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
