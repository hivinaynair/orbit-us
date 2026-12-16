"use client";

import { HeroSky } from "@repo/ui/hero-sky";
import { cn } from "@repo/ui/lib/cn";
import { OrbitLogo } from "@repo/ui/orbit-logo";
import { SuryaChandra } from "@repo/ui/surya-chandra";
import { Heart, Sparkles, Sun } from "lucide-react";
import Link from "next/link";
import type * as React from "react";
import { LANGUAGE_SWITCH_ENABLED } from "@/lib/features";
import { type AppLanguage, useOnboarding } from "@/lib/mock-onboarding";

export interface AuthSplitShellProps {
  children: React.ReactNode;
  heroTitle?: string;
  heroBody?: string;
  heroChips?: "default" | "lenses";
}

const LANGUAGES: { id: AppLanguage; label: string }[] = [
  { id: "en", label: "English" },
  { id: "hi", label: "हिंदी" },
  { id: "hinglish", label: "Hinglish" },
];

/** Two-column split layout for sign in, invite join, and under-18 screens. */
export function AuthSplitShell({
  children,
  heroTitle = "Two charts. One orbit.",
  heroBody = "Your match in a minute. A little closer every day.",
  heroChips = "default",
}: AuthSplitShellProps) {
  const { language, setLanguage } = useOnboarding();

  const chips =
    heroChips === "lenses"
      ? [
          { icon: Sun, label: "Vedic" },
          { icon: Sparkles, label: "Western" },
          { icon: Heart, label: "Relationship health" },
        ]
      : [
          { icon: Sun, label: "Quick match check" },
          { icon: Sparkles, label: "Daily, on your own" },
          { icon: Heart, label: "Daily, together" },
        ];

  return (
    <div className="grid min-h-screen bg-background text-foreground lg:grid-cols-[7fr_5fr]">
      <HeroSky className="hidden min-h-screen px-14 py-10 lg:flex">
        <div className="flex h-full flex-col gap-6">
          <Link href="/welcome" className="inline-flex w-fit items-center no-underline">
            <OrbitLogo size="md" inverted />
          </Link>

          <div className="my-auto flex flex-col items-center gap-6 text-center">
            <SuryaChandra pose="together" variant="night" width={380} height={235} />

            <div className="flex max-w-xl flex-col items-center gap-3">
              <h2 className="m-0 font-display text-5xl leading-14 font-semibold tracking-tight text-card-foreground">
                {heroTitle}
              </h2>
              <p className="m-0 text-lg leading-7 text-card-foreground/90">{heroBody}</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {chips.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex h-9 items-center gap-2 rounded-full bg-card/80 px-3.5 text-sm font-semibold text-card-foreground"
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </HeroSky>

      <div className="flex min-h-screen min-w-0 flex-col px-6 py-8 lg:px-14 lg:py-10">
        <div className="flex min-h-11 items-center justify-between lg:justify-end">
          <Link href="/welcome" className="inline-flex items-center no-underline lg:hidden">
            <OrbitLogo size="sm" />
          </Link>
          {LANGUAGE_SWITCH_ENABLED ? (
            <fieldset className="m-0 flex items-center gap-1 border-0 p-0" aria-label="Language">
              {LANGUAGES.map((item) => {
                const active = language === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLanguage(item.id)}
                    className={cn(
                      "pressable h-11 cursor-pointer rounded-full px-3 lg:h-8 text-sm font-semibold transition-colors",
                      active
                        ? "bg-saffron-tint text-foreground"
                        : "bg-transparent text-foreground hover:bg-secondary/60",
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </fieldset>
          ) : null}
        </div>

        <div className="flex flex-1 items-center justify-center py-8">
          <div className="flex w-full max-w-100 flex-col gap-5">{children}</div>
        </div>

        <footer className="flex items-center justify-end gap-5 type-meta text-muted-foreground">
          <Link
            href="/help"
            className="inline-flex min-h-11 items-center text-muted-foreground hover:text-foreground"
          >
            Help
          </Link>
        </footer>
      </div>
    </div>
  );
}
