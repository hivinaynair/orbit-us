"use client";

import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Checkbox } from "@repo/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@repo/ui/dialog";
import { HeroSky } from "@repo/ui/hero-sky";
import { Input } from "@repo/ui/input";
import { OrbitLogo } from "@repo/ui/orbit-logo";
import { SuryaChandra } from "@repo/ui/surya-chandra";
import { CheckCircle2, Heart, Lock, Share, Sparkles, Sun } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useId, useState } from "react";
import { MOCK_QUICK_RESULT, useOnboarding } from "@/lib/mock-onboarding";

const LOCKED_FEATURES = [
  {
    icon: Sun,
    title: "All 8 Ashtakoota checks",
    subtitle: "What each score means for you two",
  },
  {
    icon: CheckCircle2,
    title: "South Indian view",
    subtitle: "10 Poruthams and a Manglik check",
  },
  {
    icon: Sparkles,
    title: "Western Moon and Venus",
    subtitle: "How you each show care",
  },
  {
    icon: Heart,
    title: "A daily orbit",
    subtitle: "Even if Arjun never signs up",
  },
] as const;

function QuickResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { quickYou, quickThem, phone, setPhone } = useOnboarding();

  const [saveOpen, setSaveOpen] = useState(searchParams.get("save") === "open");
  const [savePhone, setSavePhone] = useState(phone || "98765 43210");
  const [saveOkay, setSaveOkay] = useState(true);
  const [sharedCopied, setSharedCopied] = useState(false);
  const savePhoneId = useId();
  const saveOkayId = useId();

  const youName = quickYou.name.trim() || "Meera";
  const themName = quickThem.name.trim() || "Arjun";
  const youInitial = youName[0]?.toUpperCase() || "M";
  const themInitial = themName[0]?.toUpperCase() || "A";

  function handleShare() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(`${youName} and ${themName}: ${MOCK_QUICK_RESULT.score} of 36 gunas on OrbitUs`)
        .catch(() => {});
    }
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
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-saffron-tint text-sm font-bold text-hero-foreground outline-3 outline-background">
                        {youInitial}
                      </span>
                      <span className="-ml-2 inline-flex">
                        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-chandra-tint text-sm font-bold text-hero-foreground outline-3 outline-background">
                          {themInitial}
                        </span>
                      </span>
                    </span>
                    <span className="type-label text-card-foreground">
                      {youName} and {themName}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-3.5">
                    <span className="type-hero-numeral text-card-foreground">
                      {MOCK_QUICK_RESULT.score}
                    </span>
                    <span className="font-display type-title-2 text-card-foreground">
                      of {MOCK_QUICK_RESULT.total} gunas
                    </span>
                  </div>

                  <h1 className="m-0 font-display text-3xl leading-9 font-semibold text-card-foreground">
                    {MOCK_QUICK_RESULT.band}
                  </h1>

                  <p className="m-0 max-w-130 text-base leading-6 text-muted-foreground">
                    {MOCK_QUICK_RESULT.summary}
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

                <div className="justify-self-center">
                  <SuryaChandra
                    pose="nakshatras"
                    variant="night"
                    width={300}
                    height={188}
                    alt="Rohini and Hasta, joined by a dotted line"
                  />
                </div>
              </div>
            </HeroSky>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {MOCK_QUICK_RESULT.cards.map((card) => (
                <Card key={card.title} className="flex flex-col gap-2.5 p-5.5">
                  <Badge variant={card.badgeVariant} className="self-start">
                    {card.badge}
                  </Badge>
                  <h3 className="m-0 font-display type-title-3 text-foreground">{card.title}</h3>
                  <p className="m-0 type-body text-muted-foreground">{card.body}</p>
                </Card>
              ))}
            </div>

            <p className="m-0 type-meta text-muted-foreground">
              North Indian Guna Milan with Lahiri ayanamsa. {themName}’s birth time is missing, so
              Lagna-based checks are left out.
            </p>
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
                {LOCKED_FEATURES.map(({ icon: Icon, title, subtitle }) => (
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
          <DialogHeader>
            <DialogTitle className="text-3xl leading-8.5">
              Keep {youName} and {themName}’s match
            </DialogTitle>
            <DialogDescription>
              Sign in to save it, see every check and get a short daily orbit.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4 pt-2">
            <label htmlFor={savePhoneId} className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-foreground">Mobile number</span>
              <span className="flex gap-2">
                <span className="inline-flex h-12 shrink-0 items-center rounded-md border border-input bg-card px-3.5 text-base font-medium text-foreground">
                  +91
                </span>
                <Input
                  id={savePhoneId}
                  type="tel"
                  value={savePhone}
                  placeholder="98765 43210"
                  onChange={(e) => setSavePhone(e.target.value)}
                />
              </span>
            </label>

            <label
              htmlFor={saveOkayId}
              className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-muted px-4 py-3.5 text-sm leading-5 text-foreground"
            >
              <Checkbox
                id={saveOkayId}
                checked={saveOkay}
                onCheckedChange={(val) => setSaveOkay(Boolean(val))}
                className="mt-0.5"
              />
              <span>
                I have {themName}’s okay to save their birth details. Only I see them, and I can
                delete them any time.
              </span>
            </label>

            <Button
              size="lg"
              className="w-full"
              disabled={!saveOkay}
              onClick={() => {
                setPhone(savePhone);
                setSaveOpen(false);
                router.push("/welcome?state=otp");
              }}
            >
              Send code
            </Button>

            <div className="flex items-center gap-3 type-meta text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              <span>or</span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <Button
              variant="outline"
              size="lg"
              className="w-full"
              disabled={!saveOkay}
              onClick={() => {
                setSaveOpen(false);
                router.push("/onboarding/birthday");
              }}
            >
              <img src="/logos/google-mark.svg" alt="" width={18} height={18} aria-hidden="true" />
              Continue with Google
            </Button>

            <p className="m-0 type-meta text-muted-foreground">
              Next we’ll ask what we may use your data for, then take you straight to your match.
              Your details are already filled in.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function QuickResultPage() {
  return (
    <Suspense>
      <QuickResultContent />
    </Suspense>
  );
}
