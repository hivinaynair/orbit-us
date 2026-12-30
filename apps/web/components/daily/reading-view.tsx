"use client";

import type { DailyLens } from "@repo/daily";
import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { cn } from "@repo/ui/lib/cn";
import { Notice } from "@repo/ui/notice";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { completeStep } from "@/app/(app)/today/actions";
import { nextStep, type StepId, type TodayData } from "@/lib/daily/types";
import { LineCard } from "./line-share";
import { StepRow } from "./orbit-card";
import { BirthTimeDialog } from "./setup-dialogs";
import { stepMeta } from "./step-meta";
import { useToast } from "./toast";

const LENS_LABEL: Record<DailyLens, string> = {
  vedic: "Vedic",
  western: "Western",
  health: "Health",
};

const CARD = "flex flex-col rounded-lg border border-border bg-card p-5";

function LensSwitch({ current, lead }: { current: DailyLens; lead: DailyLens }) {
  return (
    <nav aria-label="Lens" className="flex gap-1 rounded-full bg-secondary p-1">
      {(Object.keys(LENS_LABEL) as DailyLens[]).map((lens) => (
        <Link
          key={lens}
          href={lens === lead ? "/today/reading" : `/today/reading?lens=${lens}`}
          replace
          scroll={false}
          aria-current={lens === current ? "true" : undefined}
          className={cn(
            "pressable inline-flex h-10 flex-1 items-center justify-center rounded-full px-3 text-[15px] no-underline focus-visible:outline-2 focus-visible:outline-ring",
            lens === current
              ? "bg-primary font-semibold text-primary-foreground"
              : "font-medium text-secondary-foreground hover:bg-accent",
          )}
        >
          {LENS_LABEL[lens]}
        </Link>
      ))}
    </nav>
  );
}

/** The section currently at the top of the window. */
function useCurrentSection(ids: string[]) {
  const key = ids.join("|");
  const [current, setCurrent] = useState(ids[0]);
  useEffect(() => {
    const list = key.split("|");
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      const passed = list.filter(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? 9999) <= 120,
      );
      const scrolled = window.scrollY > 8;
      setCurrent(atEnd && scrolled ? list.at(-1) : (passed.at(-1) ?? list[0]));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [key]);
  return current;
}

export function ReadingView({
  data,
  canChangeLens,
  leadLens,
}: {
  data: TodayData;
  canChangeLens: boolean;
  leadLens: DailyLens;
}) {
  const router = useRouter();
  const { toast, show } = useToast();
  const [timeOpen, setTimeOpen] = useState(false);
  const [pending, start] = useTransition();
  const { daily, steps } = data;
  const { reading } = daily;
  const health = daily.lens === "health";
  const upNext = nextStep({ ...steps, read: true });

  const contents = [
    { id: "sky", title: health ? "Today’s note" : "The sky today" },
    ...reading.sections.map((s) => ({ id: s.id, title: s.title })),
    { id: "research", title: reading.research.title },
    { id: "line", title: "Today’s line" },
  ];
  const current = useCurrentSection(contents.map((c) => c.id));

  function leave(open: StepId | null) {
    const to = open ? `/today?done=read&step=${open}` : "/today?done=read";
    if (steps.read) {
      router.push(open ? `/today?step=${open}` : "/today");
      return;
    }
    start(async () => {
      const result = await completeStep(data.day, "read").catch(() => null);
      if (result?.ok) router.push(to);
      else
        show({
          text: result?.error ?? "That didn’t save. Check your connection and try again.",
          tone: "error",
        });
    });
  }

  const meta = [data.dateLabel, reading.tithi, daily.moon].filter(Boolean).join(" · ");

  return (
    <div className="flex flex-col gap-4 lg:gap-6">
      <Link
        href="/today"
        className="inline-flex items-center gap-1 self-start type-label text-primary no-underline hover:underline"
      >
        <ChevronLeft className="size-4.5" aria-hidden="true" />
        Today
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-12 xl:grid-cols-[200px_minmax(0,1fr)_320px]">
        <span className="hidden xl:block" />
        <article className="flex min-w-0 flex-col gap-4 lg:max-w-170 lg:gap-5">
          {canChangeLens ? (
            <div className="lg:hidden">
              <LensSwitch current={daily.lens} lead={leadLens} />
            </div>
          ) : null}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
            <Badge variant={health ? "health" : "vedic"}>{reading.label}</Badge>
            <span className="type-meta text-muted-foreground">{meta}</span>
          </div>
          <h1
            id="sky"
            className="m-0 scroll-mt-6 font-display text-[28px] leading-8.5 font-semibold text-balance lg:text-[44px] lg:leading-13 lg:tracking-[-0.01em]"
          >
            {daily.hero.title}
          </h1>
          {!health && !data.setup.birthTime ? (
            <Notice title="Your birth time is approximate">
              <span className="flex flex-col items-start gap-2.5">
                We use your most likely Moon sign and nakshatra, so lines about houses may shift.
                <Button variant="outline" size="sm" onClick={() => setTimeOpen(true)}>
                  Add exact birth time
                </Button>
              </span>
            </Notice>
          ) : null}
          <p className="m-0 text-[17px] leading-7 lg:text-[19px] lg:leading-7.75">
            {reading.intro}
          </p>
          {reading.sections.map((s) => (
            <section key={s.id} id={s.id} className="flex scroll-mt-6 flex-col gap-2 lg:gap-3">
              <h2 className="m-0 type-title-2">{s.title}</h2>
              <p className="m-0 type-body-lg">{s.body}</p>
            </section>
          ))}
          <section
            id="research"
            className="flex scroll-mt-6 flex-col gap-1.5 rounded-lg bg-success-tint px-5 py-5 lg:px-6"
          >
            <Badge variant="health" className="self-start">
              Research-backed
            </Badge>
            <h2 className="m-0 font-sans text-[17px] leading-6 font-semibold">
              {reading.research.title}
            </h2>
            <p className="m-0 text-base leading-6">{reading.research.claim}</p>
            {reading.research.url ? (
              <a
                href={reading.research.url}
                target="_blank"
                rel="noopener"
                className="text-[13px] leading-4.5 text-foreground/75 underline underline-offset-2"
              >
                {reading.research.citation}
              </a>
            ) : (
              <span className="text-[13px] leading-4.5 text-foreground/75">
                {reading.research.citation}
              </span>
            )}
          </section>
          <LineCard
            id="line"
            layout="article"
            line={daily.line}
            moon={daily.moon}
            onCopied={(ok) =>
              show(
                ok
                  ? { text: "Copied. Paste it anywhere." }
                  : { text: "Copying is blocked in this browser.", tone: "error" },
              )
            }
          />
        </article>

        <aside className="flex flex-col gap-4">
          <section className={cn(CARD, "gap-2 max-lg:hidden")}>
            <span className="type-meta text-muted-foreground">On this page</span>
            <nav aria-label="On this page" className="-mx-3 flex flex-col gap-0.5">
              {contents.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  aria-current={c.id === current ? "true" : undefined}
                  className={cn(
                    "rounded-sm px-3 py-2 text-sm leading-5.5 text-foreground no-underline hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring",
                    c.id === current ? "bg-secondary font-semibold" : "font-medium",
                  )}
                >
                  {c.title}
                </a>
              ))}
            </nav>
          </section>
          {canChangeLens ? (
            <section className={cn(CARD, "gap-2.5 max-lg:hidden")}>
              <h2 className="m-0 type-title-3">Change lens</h2>
              <LensSwitch current={daily.lens} lead={leadLens} />
              <span className="text-[13px] leading-4.5 text-muted-foreground">
                Same day, a different way of reading it.
              </span>
            </section>
          ) : null}
          <section className={cn(CARD, "gap-2")}>
            <h2 className="m-0 type-title-3">
              {upNext ? "Next in today’s orbit" : "That’s today’s orbit"}
            </h2>
            {upNext ? (
              <StepRow
                {...stepMeta({ ...data, lens: leadLens }, upNext)}
                state="next"
                onClick={() => leave(upNext)}
              />
            ) : null}
            <Button size="sm" disabled={pending} onClick={() => leave(null)}>
              {steps.read ? "Back to today" : "Done reading"}
            </Button>
          </section>
        </aside>
      </div>
      {timeOpen ? <BirthTimeDialog open onOpenChange={setTimeOpen} /> : null}
      {toast}
    </div>
  );
}
