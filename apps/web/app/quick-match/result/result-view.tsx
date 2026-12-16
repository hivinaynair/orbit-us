"use client";

import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Checkbox } from "@repo/ui/checkbox";
import { Dialog, DialogContent } from "@repo/ui/dialog";
import { HeroSky } from "@repo/ui/hero-sky";
import { OrbitLogo } from "@repo/ui/orbit-logo";
import { CheckCircle2, Heart, Lock, Share, Sparkle, Sun } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { WelcomeForm } from "@/app/welcome/welcome-form";
import { type BirthDetails, useOnboarding } from "@/lib/mock-onboarding";

/** Saved for the page we return to after sign-in (email code or Google). */
export const QUICK_SAVE_KEY = "orbitus.quickSave";

export function toQuickPerson(p: BirthDetails) {
  return {
    name: p.name,
    dob: p.dob,
    time: p.time,
    approxTimeLabel: p.approxTimeLabel,
    place: p.placeSelected ? p.place : "",
    placeId: p.placeSelected ? p.placeId : null,
  };
}

export function QuickResultView({
  googleEnabled,
  phoneEnabled,
}: {
  googleEnabled: boolean;
  phoneEnabled: boolean;
}) {
  const router = useRouter();
  const { quickYou, quickThem, quickResult: result } = useOnboarding();

  const [saveOpen, setSaveOpen] = useState(false);
  const [okay, setOkay] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);
  const okayId = useId();

  // Nothing to show after a reload: the details were never stored.
  useEffect(() => {
    if (!result) router.replace("/quick-match");
  }, [result, router]);

  useEffect(() => {
    if (!okay) return;
    sessionStorage.setItem(
      QUICK_SAVE_KEY,
      JSON.stringify({ you: toQuickPerson(quickYou), them: toQuickPerson(quickThem), okay }),
    );
  }, [okay, quickYou, quickThem]);

  if (!result) return null;

  const youName = result.you.name;
  const themName = result.them.name;

  const locked = [
    { icon: Sun, title: "All 8 Ashtakoota checks", subtitle: "What each score means for you two" },
    {
      icon: CheckCircle2,
      title: "South Indian view",
      subtitle: "10 Poruthams and a Manglik check",
    },
    { icon: Sparkle, title: "Western Moon and Venus", subtitle: "How you each show care" },
    { icon: Heart, title: "A daily orbit", subtitle: `Even if ${themName} never signs up` },
  ];

  function handleShare() {
    navigator.clipboard
      ?.writeText(
        `${youName} and ${themName}: ${result?.score} of ${result?.total} gunas on OrbitUs`,
      )
      .catch(() => {});
    setSharedCopied(true);
    window.setTimeout(() => setSharedCopied(false), 1800);
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="flex h-18 shrink-0 items-center justify-between border-b border-border bg-background px-6 lg:px-8">
        <Link href="/welcome" className="inline-flex items-center no-underline">
          <OrbitLogo size="sm" />
        </Link>

        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="default">
            <Link href="/quick-match">Check another</Link>
          </Button>
          <Button asChild variant="outline" size="default">
            <Link href="/welcome">Sign in</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-310 flex-1 px-6 pt-10 pb-14 lg:px-0">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="flex flex-col gap-6">
            <HeroSky className="rounded-xl">
              <div className="grid grid-cols-1 items-center gap-6 p-8 md:grid-cols-[minmax(0,1fr)_300px] md:p-10">
                <div className="flex flex-col gap-3.5">
                  <Badge variant="secondary" className="self-start">
                    Tradition
                  </Badge>

                  <div className="flex items-center gap-3">
                    <span className="inline-flex">
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#FBEBCF] text-sm font-bold text-[#1D1C31] ring-3 ring-[#26245e]">
                        {youName[0]?.toUpperCase()}
                      </span>
                      <span className="-ml-2 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#CDCEEE] text-sm font-bold text-[#1D1C31] ring-3 ring-[#26245e]">
                        {themName[0]?.toUpperCase()}
                      </span>
                    </span>
                    <span className="type-label text-card-foreground">
                      {youName} and {themName}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-3.5">
                    <span className="type-hero-numeral text-card-foreground">{result.score}</span>
                    <span className="font-display type-title-2 text-card-foreground">
                      of {result.total} gunas
                    </span>
                  </div>

                  <h1 className="m-0 font-display text-3xl leading-9 font-semibold text-card-foreground">
                    {result.headline}
                  </h1>

                  <p className="m-0 max-w-130 text-base leading-6 text-muted-foreground">
                    {result.summary}
                  </p>

                  <div className="mt-1.5 flex flex-wrap gap-3">
                    <Button size="lg" onClick={() => setSaveOpen(true)}>
                      Save this match
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={handleShare}
                      className="border-border bg-transparent text-card-foreground hover:bg-card/80"
                    >
                      <Share className="size-4.5" aria-hidden="true" />
                      {sharedCopied ? "Copied" : "Share"}
                    </Button>
                  </div>
                </div>

                <div
                  role="img"
                  aria-label={`${result.you.nakshatra} and ${result.them.nakshatra}, joined by a dotted line`}
                  className="relative justify-self-center"
                >
                  <img
                    src="/illustrations/surya-chandra-nakshatras-blank-night.svg"
                    alt=""
                    width={300}
                    height={188}
                    className="block h-auto max-w-full"
                  />
                  {[
                    { name: result.you.nakshatra, left: "21.9%" },
                    { name: result.them.nakshatra, left: "78.1%" },
                  ].map((label) => (
                    <span
                      key={label.left}
                      aria-hidden="true"
                      style={{ left: label.left }}
                      className="absolute top-[52%] w-[34%] -translate-x-1/2 -translate-y-1/2 text-center font-display text-[10px] leading-3 font-semibold tracking-[0.18em] text-balance text-[#F6EDE0]/85 uppercase"
                    >
                      {label.name}
                    </span>
                  ))}
                </div>
              </div>
            </HeroSky>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {result.cards.map((card) => (
                <Card key={card.title} className="flex flex-col gap-2.5 p-5.5">
                  <Badge
                    variant={card.badge === "Tradition" ? "vedic" : "health"}
                    className="self-start"
                  >
                    {card.badge}
                  </Badge>
                  <h3 className="m-0 font-display type-title-3 text-foreground">{card.title}</h3>
                  <p className="m-0 type-body text-muted-foreground">{card.body}</p>
                </Card>
              ))}
            </div>

            <p className="m-0 type-meta text-muted-foreground">{result.footnote}</p>
          </div>

          <aside className="flex flex-col gap-4">
            <Card className="flex flex-col gap-3.5 rounded-xl p-6">
              <h2 className="m-0 font-display type-title-3 text-foreground">
                There’s more in your match
              </h2>
              <p className="m-0 text-sm leading-5 text-muted-foreground">
                Free with an account. Save it once and it’s there whenever you want it.
              </p>

              <ul className="m-0 list-none p-0">
                {locked.map(({ icon: Icon, title, subtitle }) => (
                  <li
                    key={title}
                    className="flex items-center gap-3.5 border-t border-border py-3.5"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-secondary text-foreground">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <span className="flex flex-1 flex-col">
                      <span className="font-semibold text-foreground">{title}</span>
                      <span className="type-meta text-muted-foreground">{subtitle}</span>
                    </span>
                    <Lock className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </li>
                ))}
              </ul>

              <Button size="lg" className="w-full" onClick={() => setSaveOpen(true)}>
                Save and see everything
              </Button>
            </Card>
          </aside>
        </div>
      </main>

      <Dialog open={saveOpen} onOpenChange={setSaveOpen}>
        <DialogContent className="max-w-130 p-8">
          <WelcomeForm
            mode="save"
            returnTo="/quick-match/saved"
            googleEnabled={googleEnabled}
            phoneEnabled={phoneEnabled}
            title={`Keep ${youName} and ${themName}’s match`}
            description="Sign in to save it, see every check and get a short daily orbit."
            blocked={!okay}
            extra={
              <label
                htmlFor={okayId}
                className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-muted px-4 py-3.5 text-sm leading-5 text-foreground"
              >
                <Checkbox
                  id={okayId}
                  checked={okay}
                  onCheckedChange={(val) => setOkay(Boolean(val))}
                  className="mt-0.5"
                />
                <span>
                  I have {themName}’s okay to save their birth details. Only I see them, and I can
                  delete them any time.
                </span>
              </label>
            }
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
