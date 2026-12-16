"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/ui/dropdown-menu";
import { HeroSky } from "@repo/ui/hero-sky";
import { cn } from "@repo/ui/lib/cn";
import { OrbitLogo } from "@repo/ui/orbit-logo";
import { SuryaChandra, type SuryaChandraPose } from "@repo/ui/surya-chandra";
import { Check, ChevronDown, Globe } from "lucide-react";
import Link from "next/link";
import type * as React from "react";
import { LANGUAGE_SWITCH_ENABLED } from "@/lib/features";
import { type AppLanguage, useOnboarding } from "@/lib/mock-onboarding";

export type OnboardingStep = 1 | 2 | 3 | "done";

/** Reading first: birthday (with consent), reading (then save), partner (optional). */
const STEPS = [
  { id: 1, label: "Your birthday", href: "/onboarding/birthday" },
  { id: 2, label: "Your reading", href: "/onboarding/reading" },
  { id: 3, label: "Your partner", href: "/onboarding/partner" },
] as const;

const LANGUAGE_OPTIONS: { id: AppLanguage; label: string; hint: string }[] = [
  { id: "en", label: "English", hint: "Readings in plain English" },
  { id: "hi", label: "हिंदी", hint: "सरल हिंदी में पढ़ें" },
  { id: "hinglish", label: "Hinglish", hint: "Hindi aur English, dono saath" },
];

export interface OnboardingShellProps {
  step: OnboardingStep;
  timeLabel: string;
  children: React.ReactNode;
  companion?: {
    pose: SuryaChandraPose;
    notes: { title: string; body: string }[];
  };
  contentWidth?: "narrow" | "medium" | "wide";
}

/** Slim 72px setup top bar with 3-step progress trail, language menu, and optional companion sky card. */
export function OnboardingShell({
  step,
  timeLabel,
  children,
  companion,
  contentWidth = "wide",
}: OnboardingShellProps) {
  const { language, setLanguage } = useOnboarding();
  const currentLangLabel =
    LANGUAGE_OPTIONS.find((item) => item.id === language)?.label ?? "English";

  const numericStep = step === "done" ? 4 : step;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="flex h-18 shrink-0 items-center justify-between gap-4 border-b border-border bg-background px-6 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Link href="/welcome" className="inline-flex items-center justify-self-start no-underline">
          <OrbitLogo size="sm" />
        </Link>

        <nav aria-label="Setup steps" className={cn("hidden", step !== "done" && "md:block")}>
          <ol className="m-0 flex list-none items-center gap-1 p-0">
            {STEPS.map((item, idx) => {
              const completed = numericStep > item.id;
              const active = numericStep === item.id;
              return (
                <li key={item.id} className="flex items-center">
                  {idx > 0 ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mx-1 h-0.5 w-6 rounded-full",
                        numericStep > item.id - 1 && numericStep >= item.id
                          ? "bg-success"
                          : "bg-border",
                      )}
                    />
                  ) : null}

                  {completed || active ? (
                    <Link
                      href={item.href}
                      aria-current={active ? "step" : undefined}
                      className={cn(
                        "pressable inline-flex h-9 items-center gap-2 rounded-full pr-3.5 pl-1.5 text-sm leading-5 font-semibold text-foreground no-underline transition-colors hover:bg-secondary",
                        active && "bg-secondary",
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                          completed
                            ? "bg-success text-success-foreground"
                            : "bg-primary text-primary-foreground",
                        )}
                      >
                        {completed ? (
                          <Check className="size-3.5 stroke-3" aria-hidden="true" />
                        ) : (
                          item.id
                        )}
                      </span>
                      {item.label}
                    </Link>
                  ) : (
                    <span className="inline-flex h-9 items-center gap-2 pr-3.5 pl-1.5 text-sm leading-5 font-semibold text-muted-foreground">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-input text-xs font-bold text-muted-foreground">
                        {item.id}
                      </span>
                      {item.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="flex items-center gap-4 justify-self-end">
          <span className="hidden type-meta text-muted-foreground lg:inline">{timeLabel}</span>
          <span className="type-meta text-muted-foreground md:hidden">
            {step === "done" ? timeLabel : `Step ${step} of 3`}
          </span>

          {LANGUAGE_SWITCH_ENABLED ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label={`Language: ${currentLangLabel}`}
                  className="pressable inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background pr-2.5 pl-3 text-sm font-semibold text-foreground hover:border-input"
                >
                  <Globe className="size-4 shrink-0" aria-hidden="true" />
                  <span>{currentLangLabel}</span>
                  <ChevronDown className="size-3.5 shrink-0" aria-hidden="true" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-70 p-2">
                {LANGUAGE_OPTIONS.map((item) => {
                  const selected = language === item.id;
                  return (
                    <DropdownMenuItem
                      key={item.id}
                      onSelect={() => setLanguage(item.id)}
                      className={cn(selected && "bg-secondary")}
                    >
                      <span className="flex flex-col">
                        <span
                          className={cn(
                            "type-label text-foreground",
                            item.id === "hi" && "font-hindi",
                          )}
                        >
                          {item.label}
                        </span>
                        <span className="type-meta text-muted-foreground">{item.hint}</span>
                      </span>
                      {selected ? <Check className="size-4 shrink-0 text-primary" /> : null}
                    </DropdownMenuItem>
                  );
                })}
                <p className="mx-3 mt-1 mb-1.5 type-meta text-muted-foreground">
                  Switch any time, even mid-chat with Guru.
                </p>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : null}

          <Link
            href="/today"
            className="text-sm font-semibold text-primary no-underline hover:underline"
          >
            Finish later
          </Link>
        </div>
      </header>

      <main
        className={cn(
          "flex flex-1 items-start justify-center px-6 pt-10 lg:px-8 lg:pt-24",
          companion ? "pb-12" : "pb-14",
        )}
      >
        {companion ? (
          <div className="grid w-full max-w-280 grid-cols-1 items-start gap-12 lg:items-stretch lg:grid-cols-[560px_minmax(0,1fr)] lg:gap-18">
            <div className="flex w-full max-w-140 flex-col gap-5">{children}</div>
            <aside className="hidden lg:block">
              <HeroSky className="h-full rounded-xl">
                <div className="flex flex-1 flex-col justify-between gap-6 px-10 pt-8 pb-10">
                  <div className="mx-auto flex w-full max-w-108 justify-center">
                    <SuryaChandra pose={companion.pose} variant="night" width={432} height={270} />
                  </div>
                  <div className="flex flex-col gap-5">
                    {companion.notes.map((note) => (
                      <div key={note.title} className="flex flex-col gap-1.5">
                        <h2 className="m-0 font-display type-title-3 text-card-foreground">
                          {note.title}
                        </h2>
                        <p className="m-0 type-body text-muted-foreground">{note.body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </HeroSky>
            </aside>
          </div>
        ) : (
          <div
            className={cn(
              "flex w-full flex-col gap-5",
              contentWidth === "narrow" && "max-w-140",
              contentWidth === "medium" && "max-w-190",
              contentWidth === "wide" && "max-w-280",
            )}
          >
            {children}
          </div>
        )}
      </main>
    </div>
  );
}
