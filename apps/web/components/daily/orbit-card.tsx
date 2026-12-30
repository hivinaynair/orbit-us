"use client";

import { cn } from "@repo/ui/lib/cn";
import { Check, ChevronRight, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { doneCount, nextStep, STEP_ORDER, type StepId, type TodayData } from "@/lib/daily/types";
import { stepMeta } from "./step-meta";

const CIRC = 2 * Math.PI * 21;

function OrbitRing({ done }: { done: number }) {
  return (
    <svg
      width="52"
      height="52"
      viewBox="0 0 52 52"
      role="img"
      aria-label={`${done} of 4 done`}
      className="shrink-0"
    >
      <circle cx="26" cy="26" r="21" fill="none" strokeWidth="8" className="stroke-secondary" />
      <circle
        cx="26"
        cy="26"
        r="21"
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={CIRC.toFixed(1)}
        strokeDashoffset={(CIRC * (1 - done / 4)).toFixed(1)}
        transform="rotate(-90 26 26)"
        className={cn(
          "stroke-primary transition-[stroke-dashoffset] duration-420 ease-out",
          done === 0 && "opacity-0",
        )}
      />
      <text
        x="26"
        y="30.7"
        textAnchor="middle"
        className="fill-foreground font-numeral text-[13px]"
      >
        {done}/4
      </text>
    </svg>
  );
}

export interface StepRowProps {
  title: string;
  hint: string;
  Icon: LucideIcon;
  state: "done" | "next" | "later";
  href?: string;
  onClick?: () => void;
  className?: string;
}

/** One step: saffron when it is next, struck through once done. Done rows can be reopened. */
export function StepRow({ title, hint, Icon, state, href, onClick, className }: StepRowProps) {
  const body = (
    <>
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full transition-colors duration-220",
          state === "done" && "bg-success text-success-foreground",
          state === "next" && "bg-saffron text-hero-foreground outline-4 outline-saffron/30",
          state === "later" && "bg-secondary text-muted-foreground",
        )}
      >
        {state === "done" ? (
          <Check className="size-4.5" aria-hidden="true" />
        ) : (
          <Icon className="size-4.5" aria-hidden="true" />
        )}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span
          className={cn(
            "text-[15px] leading-5 font-semibold",
            state === "done" && "text-muted-foreground line-through",
          )}
        >
          {title}
          {state === "done" ? <span className="sr-only"> (done)</span> : null}
        </span>
        <span className="text-[13px] leading-4.5 text-muted-foreground">{hint}</span>
      </span>
      {state === "done" ? null : (
        <ChevronRight className="size-4.5 shrink-0 text-muted-foreground" aria-hidden="true" />
      )}
    </>
  );
  const classes = cn(
    "pressable flex w-full cursor-pointer items-center gap-3 rounded-sm py-2.5 text-left text-foreground no-underline focus-visible:outline-2 focus-visible:outline-ring",
    className,
  );
  return href ? (
    <Link href={href} className={classes}>
      {body}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={classes}>
      {body}
    </button>
  );
}

export function OrbitCard({
  data,
  onOpen,
  className,
}: {
  data: TodayData;
  onOpen: (step: StepId) => void;
  className?: string;
}) {
  const done = doneCount(data.steps);
  const next = nextStep(data.steps);
  const { partner, theirs } = data;
  const mood = theirs?.mood;
  return (
    <section
      aria-labelledby="orbit-title"
      className={cn(
        "flex flex-col gap-1.5 rounded-[24px] border border-border bg-card px-4 pt-4 pb-3",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <OrbitRing done={done} />
        <div className="flex min-w-0 flex-1 flex-col">
          <h2 id="orbit-title" className="m-0 type-title-3">
            Today’s orbit
          </h2>
          <span className="text-[13px] leading-4.5 text-muted-foreground">
            {data.hideStreaks
              ? "About 3 minutes. Do as much as you like."
              : partner?.kind === "linked"
                ? "About 3 minutes. Your streak grows on days you both check in."
                : "About 3 minutes. Your streak grows on days you check in."}
          </span>
        </div>
      </div>

      <ol className="m-0 flex list-none flex-col p-0">
        {STEP_ORDER.map((step) => (
          <li key={step} className="border-b border-border last:border-b-0">
            <StepRow
              {...stepMeta(data, step)}
              state={data.steps[step] ? "done" : step === next ? "next" : "later"}
              href={step === "read" ? "/today/reading" : undefined}
              onClick={() => onOpen(step)}
            />
          </li>
        ))}
      </ol>

      {partner && theirs ? (
        <div className="flex items-center gap-2.5 rounded-[14px] bg-chandra-tint px-3 py-2.5">
          <span
            aria-hidden="true"
            className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-card text-[13px] font-semibold"
          >
            {partner.name.charAt(0).toUpperCase()}
          </span>
          <span className="min-w-0 flex-1 truncate text-sm leading-5">
            <b className="font-semibold">{partner.name}</b> · {theirs.done} of 4 done
            {mood ? ` · feels ${mood}` : ""}
          </span>
          <span aria-hidden="true" className="inline-flex gap-0.75">
            {STEP_ORDER.map((step, i) => (
              <span
                key={step}
                className={cn("size-2 rounded-full", i < theirs.done ? "bg-success" : "bg-input")}
              />
            ))}
          </span>
        </div>
      ) : null}
    </section>
  );
}
