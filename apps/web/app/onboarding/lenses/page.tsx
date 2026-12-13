"use client";

import { Button } from "@repo/ui/button";
import { cn } from "@repo/ui/lib/cn";
import { Check, ChevronLeft, Heart, Sparkles, Sun } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { saveLenses } from "@/app/onboarding/actions";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { type LensSelection, useOnboarding } from "@/lib/mock-onboarding";

const LENS_OPTIONS: {
  key: keyof LensSelection;
  title: string;
  description: string;
  tintClass: string;
  icon: typeof Sun;
}[] = [
  {
    key: "vedic",
    title: "Vedic Kundli",
    description: "Kundli and Guna Milan from Indian astrology.",
    tintClass: "bg-saffron-tint",
    icon: Sun,
  },
  {
    key: "western",
    title: "Western zodiac",
    description: "Sun signs, the way most Western apps read them.",
    tintClass: "bg-chandra-tint",
    icon: Sparkles,
  },
  {
    key: "health",
    title: "Relationship health",
    description: "What research says keeps couples close.",
    tintClass: "bg-rose-tint",
    icon: Heart,
  },
];

export default function LensesPage() {
  const router = useRouter();
  const { lenses, setLenses } = useOnboarding();

  const selectedCount = Object.values(lenses).filter(Boolean).length;

  const [saving, setSaving] = useState(false);

  async function handleMakeChart() {
    setSaving(true);
    const result = await saveLenses(lenses);
    setSaving(false);
    if (result.ok) router.push("/onboarding/chart");
  }

  function toggleLens(key: keyof LensSelection) {
    setLenses({ ...lenses, [key]: !lenses[key] });
  }

  return (
    <OnboardingShell step={3} timeLabel="Under a minute left" contentWidth="medium">
      <div className="flex flex-col gap-5 py-2">
        <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
          How do you want to see your match?
        </h1>
        <p className="m-0 type-body-lg text-muted-foreground">
          Pick one or more. Change it whenever you like.
        </p>

        <div className="grid grid-cols-1 items-stretch gap-3 md:grid-cols-3">
          {LENS_OPTIONS.map(({ key, title, description, tintClass, icon: Icon }) => {
            const checked = lenses[key];
            return (
              <button
                key={key}
                type="button"
                aria-pressed={checked}
                onClick={() => toggleLens(key)}
                className={cn(
                  "pressable hover-lift flex cursor-pointer flex-col gap-2.5 rounded-lg p-5 text-left text-foreground",
                  tintClass,
                  checked ? "border-2 border-primary" : "border border-transparent",
                )}
              >
                <span className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-sm bg-card">
                    <Icon className="size-5.5 shrink-0 text-foreground" aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      "flex size-6 items-center justify-center rounded-sm border-2",
                      checked
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-input bg-card",
                    )}
                  >
                    {checked ? <Check className="size-3.5 stroke-3" aria-hidden="true" /> : null}
                  </span>
                </span>

                <span className="font-display text-xl leading-7 font-semibold text-foreground">
                  {title}
                </span>
                <span className="text-sm leading-5 text-foreground/90">{description}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Link
            href="/onboarding/birth"
            className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground no-underline hover:text-foreground"
          >
            <ChevronLeft className="size-4 shrink-0" aria-hidden="true" />
            Back
          </Link>
          <span className="flex-1" />
          <Button size="lg" disabled={selectedCount === 0 || saving} onClick={handleMakeChart}>
            Make my chart
          </Button>
        </div>
      </div>
    </OnboardingShell>
  );
}
