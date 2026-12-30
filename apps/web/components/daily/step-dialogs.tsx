"use client";

import type { Mood } from "@repo/db/schema";
import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { cn } from "@repo/ui/lib/cn";
import { Switch } from "@repo/ui/switch";
import { Sun } from "lucide-react";
import { useState, useTransition } from "react";
import {
  completeStep,
  remindHabit,
  saveAnswer,
  saveCheckIn,
  setShareMood,
  swapHabit,
} from "@/app/(app)/today/actions";
import { CHECK_IN_TAGS, MOODS, type TodayData } from "@/lib/daily/types";
import { SheetDialog } from "./sheet-dialog";

export interface StepDialogProps {
  data: TodayData;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Called once the step is saved, with how many of today's four are now done. */
  onDone: (done: number) => void;
  onError: (message: string) => void;
}

const OFFLINE = "That didn’t save. Check your connection and try again.";
const TEXTAREA =
  "w-full resize-none rounded-2xl border border-input bg-card p-4 text-base leading-6 text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Runs a server action, reporting a refused save or a lost connection the same way. */
function useSave(onError: (message: string) => void) {
  const [pending, start] = useTransition();
  function run<T extends { ok: boolean; error?: string }>(
    action: () => Promise<T>,
    then?: (result: T) => unknown,
  ) {
    start(async () => {
      try {
        const result = await action();
        if (result.ok) then?.(result);
        else onError(result.error ?? OFFLINE);
      } catch {
        onError(OFFLINE);
      }
    });
  }
  return { pending, run };
}

const saved = (onDone: (done: number) => void) => (r: Awaited<ReturnType<typeof completeStep>>) =>
  r.ok && onDone(r.done);

export function HabitDialog({ data, open, onOpenChange, onDone, onError }: StepDialogProps) {
  const { pending, run } = useSave(onError);
  const { habit } = data.daily;
  const done = data.steps.habit;
  return (
    <SheetDialog
      open={open}
      onOpenChange={onOpenChange}
      step="Step 2 of 4"
      title={habit.title}
      badge={
        <Badge variant="health" className="self-start">
          Research-backed
        </Badge>
      }
    >
      <p className="m-0 type-body-lg">{habit.body}</p>
      <div className="flex flex-col gap-1 rounded-lg bg-saffron-tint px-5 py-4">
        <span className="type-label">Why it helps</span>
        <p className="m-0 text-[15px] leading-5.5">{habit.why}</p>
        <span className="mt-1 text-[13px] leading-4.5 text-muted-foreground">{habit.citation}</span>
      </div>
      <span className="flex-1" />
      <Button
        size="lg"
        className="w-full shrink-0"
        disabled={pending}
        onClick={() =>
          done ? onOpenChange(false) : run(() => completeStep(data.day, "habit"), saved(onDone))
        }
      >
        {done ? "Done for today" : "I did it"}
      </Button>
      {done ? null : (
        <div className="flex shrink-0 flex-wrap justify-center gap-2">
          {data.canRemind ? (
            <Button
              variant="outline"
              size="sm"
              disabled={pending || data.mine.reminded}
              onClick={() => run(() => remindHabit(data.day))}
            >
              {data.mine.reminded ? "Email set for 8 PM" : "Email me at 8 PM"}
            </Button>
          ) : null}
          <Button
            variant="ghost"
            size="sm"
            disabled={pending}
            onClick={() => run(() => swapHabit(data.day))}
          >
            Swap habit
          </Button>
        </div>
      )}
    </SheetDialog>
  );
}

const FACE: Record<Mood, { mouth: string; tint: string }> = {
  low: { mouth: "M8 17q4-4 8 0", tint: "bg-chandra-tint" },
  meh: { mouth: "M8 16q4-2 8 0", tint: "bg-secondary" },
  okay: { mouth: "M8 15h8", tint: "bg-saffron-tint" },
  good: { mouth: "M8 14q4 3 8 0", tint: "bg-success-tint" },
  great: { mouth: "M7 13q5 6 10 0", tint: "bg-sindoor-tint" },
};

export function CheckInDialog({
  data,
  open,
  onOpenChange,
  onDone,
  onError,
}: Omit<StepDialogProps, "onDone"> & { onDone: (done: number, celebrate: boolean) => void }) {
  const { pending, run } = useSave(onError);
  const [mood, setMood] = useState<Mood | null>(data.mine.mood);
  const [tags, setTags] = useState<string[]>(data.mine.tags);
  const [note, setNote] = useState(data.mine.note);
  const [share, setShare] = useState(data.shareMood);
  const partner = data.partner?.kind === "linked" ? data.partner.name : null;
  const options = data.partner ? CHECK_IN_TAGS.couple : CHECK_IN_TAGS.solo;

  function submit() {
    if (!mood || pending) return;
    run(
      () => saveCheckIn(data.day, { mood, tags, note }),
      (r) => r.ok && onDone(r.done, r.celebrate),
    );
  }

  return (
    <SheetDialog
      open={open}
      onOpenChange={onOpenChange}
      step="Step 3 of 4"
      title="How did today feel?"
      onKeyDown={(e) => {
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit();
      }}
    >
      <fieldset className="m-0 flex justify-between border-0 p-0">
        <legend className="sr-only">Mood</legend>
        {MOODS.map(({ id, label }) => (
          <label
            key={id}
            className="group flex cursor-pointer flex-col items-center gap-1.5 text-[13px] leading-4.5 font-medium text-muted-foreground has-checked:font-semibold has-checked:text-foreground"
          >
            <input
              type="radio"
              name="mood"
              value={id}
              checked={mood === id}
              onChange={() => setMood(id)}
              className="peer sr-only"
            />
            <span
              className={cn(
                "pressable flex size-13 items-center justify-center rounded-full text-foreground outline-2 outline-offset-2 outline-transparent group-active:scale-[0.97] peer-checked:outline-primary peer-focus-visible:outline-ring",
                FACE[id].tint,
                mood && mood !== id && "opacity-55",
              )}
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M9 9h.01M15 9h.01" />
                <path d={FACE[id].mouth} />
              </svg>
            </span>
            {label}
          </label>
        ))}
      </fieldset>

      <fieldset className="m-0 flex flex-wrap gap-2 border-0 p-0">
        <legend className="sr-only">What was in the day</legend>
        {options.map((tag) => {
          const on = tags.includes(tag);
          return (
            <Button
              key={tag}
              variant={on ? "default" : "outline"}
              size="sm"
              aria-pressed={on}
              onClick={() => setTags(on ? tags.filter((t) => t !== tag) : [...tags, tag])}
            >
              {tag}
            </Button>
          );
        })}
      </fieldset>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        maxLength={1000}
        aria-label="Add a line, only you can see it"
        placeholder="Add a line, only you can see it"
        className={cn(TEXTAREA, "h-28 shrink-0")}
      />

      {partner ? (
        <div className="flex items-center gap-3">
          <label htmlFor="share-mood" className="flex-1 text-sm leading-5 font-medium">
            Share my mood with {partner}
          </label>
          <Switch
            id="share-mood"
            checked={share}
            onCheckedChange={(on) => {
              setShare(on);
              setShareMood(on).catch(() => {
                setShare(!on);
                onError(OFFLINE);
              });
            }}
          />
        </div>
      ) : null}

      <span className="flex-1" />
      <Button size="lg" className="w-full shrink-0" disabled={!mood || pending} onClick={submit}>
        {data.steps.checkIn ? "Update check-in" : "Save check-in"}
      </Button>
      <span className="text-[13px] leading-4.5 text-muted-foreground">
        {partner
          ? share
            ? `${partner} sees your mood, never your line or tags.`
            : `Private. ${partner} only sees that you checked in.`
          : "Private. Only you can see this."}
        <span className="max-sm:hidden"> Press ⌘ or Ctrl + Enter to save.</span>
      </span>
    </SheetDialog>
  );
}

/** Step 4. Panchang, tarot or a shared question, by lens. */
export function CardDialog(props: StepDialogProps) {
  if (props.data.lens === "vedic" && props.data.panchang) return <PanchangDialog {...props} />;
  if (props.data.lens === "western") return <TarotDialog {...props} />;
  return <QuestionDialog {...props} />;
}

function PanchangDialog({ data, open, onOpenChange, onDone, onError }: StepDialogProps) {
  const { pending, run } = useSave(onError);
  const p = data.panchang;
  if (!p) return null;
  const done = data.steps.card;
  return (
    <SheetDialog
      open={open}
      onOpenChange={onOpenChange}
      step="Step 4 of 4"
      title="Today’s Panchang"
      badge={
        <Badge variant="vedic" className="self-start">
          Tradition
        </Badge>
      }
    >
      <p className="m-0 type-body-lg">{p.line}</p>
      <dl className="m-0 flex flex-col">
        {p.rows.map((row) => (
          <div
            key={row.name}
            className="flex items-baseline gap-3 border-b border-border py-2.5 last:border-b-0"
          >
            <dt className="w-24 shrink-0 text-sm text-muted-foreground">{row.name}</dt>
            <dd className="m-0 flex flex-1 flex-wrap items-baseline justify-between gap-x-3">
              <span className="type-label">{row.value}</span>
              {row.until ? (
                <span className="text-[13px] leading-4.5 text-muted-foreground">{row.until}</span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-0.5 rounded-2xl bg-saffron-tint px-4 py-3">
          <span className="text-[13px] leading-4.5">Sunrise and sunset</span>
          <span className="type-label">
            {p.sunrise}, {p.sunset}
          </span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-2xl bg-secondary px-4 py-3">
          <span className="text-[13px] leading-4.5">Rahu Kaal</span>
          <span className="type-label">{p.rahuKaal}</span>
        </div>
      </div>
      {data.talk ? (
        <p className="m-0 text-[15px] leading-5.5 text-muted-foreground">
          A good time to talk today is{" "}
          <b className="font-semibold text-foreground">{data.talk.time}</b>.
        </p>
      ) : null}
      <span className="flex-1" />
      <Button
        size="lg"
        className="w-full shrink-0"
        disabled={pending}
        onClick={() =>
          done ? onOpenChange(false) : run(() => completeStep(data.day, "card"), saved(onDone))
        }
      >
        {done ? "Close" : "Done"}
      </Button>
      {data.place ? (
        <span className="text-[13px] leading-4.5 text-muted-foreground">
          Times for {data.place.label}.
        </span>
      ) : null}
    </SheetDialog>
  );
}

function TarotDialog({ data, open, onOpenChange, onDone, onError }: StepDialogProps) {
  const { pending, run } = useSave(onError);
  const done = data.steps.card;
  const [turned, setTurned] = useState(done);
  const { tarot } = data.daily;
  const frame = "h-82.5 w-55 shrink-0 self-center rounded-lg max-sm:h-70 max-sm:w-47";
  return (
    <SheetDialog
      open={open}
      onOpenChange={onOpenChange}
      step="Step 4 of 4"
      title="Today’s card"
      className="sm:h-185"
    >
      {turned ? (
        <>
          <div
            className={cn(
              frame,
              "animate-card-turn flex flex-col items-center justify-center gap-4 bg-saffron p-5 text-center text-hero-foreground",
            )}
          >
            <Sun className="size-11" aria-hidden="true" />
            <span className="font-display text-2xl leading-7.5 font-semibold text-balance">
              {tarot.name}
            </span>
          </div>
          <Badge variant="western" className="self-start">
            For reflection
          </Badge>
          <p className="m-0 type-body-lg">{tarot.line}</p>
          <span className="flex-1" />
          <Button
            size="lg"
            className="w-full shrink-0"
            disabled={pending}
            onClick={() =>
              done ? onOpenChange(false) : run(() => completeStep(data.day, "card"), saved(onDone))
            }
          >
            {done ? "Close" : "Keep this card"}
          </Button>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={() => setTurned(true)}
            className={cn(
              frame,
              "pressable flex cursor-pointer flex-col items-center justify-center gap-2.5 bg-[#26245E] text-sm font-semibold text-[#F5AE4B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            )}
          >
            <Sun className="size-11" aria-hidden="true" />
            Turn the card
          </button>
          <p className="m-0 type-body-lg text-muted-foreground">
            Hold a question{data.partner ? " about you two" : ""} in mind, then turn the card.
          </p>
          <span className="flex-1" />
          <span className="type-meta text-muted-foreground">
            One card a day. Public domain Rider-Waite meanings.
          </span>
        </>
      )}
    </SheetDialog>
  );
}

function QuestionDialog({ data, open, onOpenChange, onDone, onError }: StepDialogProps) {
  const { pending, run } = useSave(onError);
  const [answer, setAnswer] = useState(data.mine.answer);
  const partner = data.partner?.kind === "linked" ? data.partner.name : null;
  const mine = data.mine.answer;
  return (
    <SheetDialog
      open={open}
      onOpenChange={onOpenChange}
      step="Step 4 of 4"
      title={data.daily.question}
      badge={
        <Badge variant="western" className="self-start">
          For reflection
        </Badge>
      }
      onKeyDown={(e) => {
        if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && !mine && answer.trim())
          run(() => saveAnswer(data.day, answer), saved(onDone));
      }}
    >
      {mine ? (
        <>
          <div className="flex flex-col gap-1 rounded-lg bg-secondary px-5 py-4">
            <span className="type-label">You said</span>
            <p className="m-0 text-base leading-6 whitespace-pre-wrap">{mine}</p>
          </div>
          {partner ? (
            <div className="flex flex-col gap-1 rounded-lg bg-chandra-tint px-5 py-4">
              <span className="type-label">
                {data.theirAnswer ? `${partner} said` : `Waiting for ${partner}`}
              </span>
              <p className="m-0 text-base leading-6 whitespace-pre-wrap">
                {data.theirAnswer ?? `You’ll both see the answers once ${partner} writes one.`}
              </p>
            </div>
          ) : null}
          <span className="flex-1" />
          <Button size="lg" className="w-full shrink-0" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </>
      ) : (
        <>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            maxLength={1000}
            aria-label="Your answer"
            placeholder="A line or two is plenty"
            className={cn(TEXTAREA, "h-36 shrink-0")}
          />
          <span className="flex-1" />
          <Button
            size="lg"
            className="w-full shrink-0"
            disabled={!answer.trim() || pending}
            onClick={() => run(() => saveAnswer(data.day, answer), saved(onDone))}
          >
            Save my answer
          </Button>
          <span className="text-[13px] leading-4.5 text-muted-foreground">
            {partner
              ? `${partner} sees this only after answering too. You can’t change it later.`
              : "Private. Only you can see this."}
          </span>
        </>
      )}
    </SheetDialog>
  );
}
