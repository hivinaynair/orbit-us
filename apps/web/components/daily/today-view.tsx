"use client";

import { Badge, type BadgeProps } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { HeroSky } from "@repo/ui/hero-sky";
import { cn } from "@repo/ui/lib/cn";
import { Notice } from "@repo/ui/notice";
import { SuryaChandra } from "@repo/ui/surya-chandra";
import {
  ArrowRight,
  Bell,
  BookOpen,
  ChevronRight,
  Clock,
  Eye,
  Globe,
  Heart,
  type LucideIcon,
  MessageCircle,
  WifiOff,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState, useTransition } from "react";
import { sendNudge, setHideStreaks } from "@/app/(app)/today/actions";
import { doneCount, type StepId, type TodayData } from "@/lib/daily/types";
import { Constellation } from "./constellation";
import { LineCard } from "./line-share";
import { NakshatraArt } from "./nakshatra-art";
import { OrbitCard } from "./orbit-card";
import { BirthTimeDialog, LensesDialog, PlaceDialog } from "./setup-dialogs";
import { CardDialog, CheckInDialog, HabitDialog } from "./step-dialogs";
import { useToast } from "./toast";
import { useDailySync, useOffline } from "./use-daily-sync";

type Panel = Exclude<StepId, "read"> | "birthTime" | "lenses" | "place";

const LABEL_VARIANT: Record<string, BadgeProps["variant"]> = {
  "From your charts today": "vedic",
  Tradition: "vedic",
  "Research-backed": "health",
  "For reflection": "western",
};

const STEP_DONE: Record<StepId, string> = {
  read: "Reading done.",
  habit: "Habit done.",
  checkIn: "Checked in.",
  card: "Step done.",
};

/** What the hero says: the day's headline, or a softer message for the moment. */
function heroFor(data: TodayData) {
  const { steps, orbit, partner, theirs, minutesLeft, daily, lens } = data;
  const done = doneCount(steps);
  const read = lens === "health" ? "Read today’s note" : "Read today’s sky";
  if (done === 4 && (!theirs || theirs.checkedIn))
    return {
      badge: "Orbit complete",
      variant: "success" as const,
      title: data.quiet ? "Rest easy tonight" : "See you tomorrow at sunrise",
      body: data.tomorrow,
      cta: "Read today again",
      quietCta: true,
    };
  if (minutesLeft !== null && done < 4)
    return {
      badge: daily.hero.label,
      variant: "secondary" as const,
      title: "Rest first, talk tomorrow",
      body:
        data.moonLeavesAt && lens === "vedic"
          ? `The ${daily.moon?.replace(" in ", " leaves ")} at ${data.moonLeavesAt}.`
          : "It’s late. Tonight’s steps can be short and gentle.",
      cta: steps.read ? "Read it again" : read,
      quietCta: steps.read,
    };
  if (done === 0 && !orbit.todayCounts && !data.hideStreaks) {
    if (orbit.yesterday === "rest")
      return {
        badge: "Rest day",
        variant: "secondary" as const,
        title: "Rest is part of the orbit",
        body: `Yesterday was a rest day, so your streak is safe. ${restDays(orbit.restDaysLeft)} left this month.`,
        cta: read,
        quietCta: false,
      };
    if (orbit.yesterday === "missed" && orbit.streak === 0)
      return {
        badge: "Welcome back",
        variant: "secondary" as const,
        title: "Life happens. Pick up where you are",
        body: `No catching up needed. Today is new${partner ? " for both of you" : ""}, and your stars are all still here.`,
        cta: read,
        quietCta: false,
      };
  }
  return {
    badge: daily.hero.label,
    variant: "secondary" as const,
    title: daily.hero.title,
    body: daily.hero.body,
    cta: steps.read ? "Read it again" : read,
    quietCta: steps.read,
  };
}

const restDays = (n: number) => (n === 0 ? "None" : n === 1 ? "1 rest day" : `${n} rest days`);

function timeLeft(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const mins = m === 1 ? "1 minute" : `${m} minutes`;
  if (!h) return mins;
  return `${h === 1 ? "1 hour" : `${h} hours`}${m ? ` ${mins}` : ""}`;
}

export function TodayView({
  data,
  openStep,
  justDone,
}: {
  data: TodayData;
  openStep: Panel | null;
  justDone: StepId | null;
}) {
  const router = useRouter();
  const [panel, setPanel] = useState<Panel | null>(openStep);
  const { toast, show } = useToast();
  const offline = useOffline();
  useDailySync(data.timezone);

  const { daily, partner, theirs, orbit, steps } = data;
  const done = doneCount(steps);
  const hero = heroFor(data);
  const linked = partner?.kind === "linked";
  const waiting = Boolean(theirs && steps.checkIn && !theirs.checkedIn);
  const settingUp = !data.setup.birthTime || !data.setup.partner;
  const showSetup = settingUp && orbit.stars < 7;

  function announce(step: StepId, count: number) {
    const theirPart = partner && theirs ? ` · ${partner.name}’s on ${theirs.done}` : "";
    show({ text: `${STEP_DONE[step]} ${count} of 4${theirPart}` });
  }

  // Arriving from the reading page: say it was saved, then tidy the address.
  // biome-ignore lint/correctness/useExhaustiveDependencies: once, on arrival
  useEffect(() => {
    if (justDone) announce(justDone, done);
    if (justDone || openStep) window.history.replaceState(null, "", "/today");
  }, []);

  function finish(step: Exclude<StepId, "read">, count: number) {
    setPanel(null);
    if (!steps[step]) announce(step, count);
  }

  const dialog = {
    data,
    onOpenChange: (open: boolean) => setPanel(open ? panel : null),
    onError: (text: string) => show({ text, tone: "error" }),
  };

  return (
    <div className="flex flex-col gap-5 lg:gap-7">
      {offline ? (
        <Notice
          title="You’re offline"
          icon={<WifiOff className="mt-0.5 size-5 shrink-0" aria-hidden="true" />}
        >
          This is the last version we loaded. Steps will save once you’re back.
        </Notice>
      ) : null}
      {data.minutesLeft !== null && done < 4 ? (
        <Notice
          title={`${4 - done} ${done === 3 ? "step" : "steps"}, ${timeLeft(data.minutesLeft)} left`}
          icon={<Clock className="mt-0.5 size-5 shrink-0" aria-hidden="true" />}
        >
          Today’s orbit stays open until 3 AM.
          {partner && theirs?.checkedIn ? ` ${partner.name} has checked in.` : ""}
        </Notice>
      ) : null}
      {partner && theirs?.nudgedMe && !steps.checkIn ? (
        <Notice
          title={`${partner.name} sent you a gentle nudge`}
          icon={<Bell className="mt-0.5 size-5 shrink-0" aria-hidden="true" />}
        >
          Check in when you have a minute.
        </Notice>
      ) : null}

      <HeroSky className="rounded-[24px] lg:min-h-85 lg:rounded-[28px]">
        <div className="flex flex-col gap-2 p-5 pb-6 lg:gap-3.5 lg:px-12 lg:pt-10 lg:pb-5">
          <div className="flex items-start justify-between lg:contents">
            <Badge variant={hero.variant} className="self-start">
              {hero.badge}
            </Badge>
            <div className="-mt-1 -mr-1 w-26 shrink-0 lg:absolute lg:top-7 lg:right-16 lg:m-0 lg:w-90">
              {data.stars ? (
                <NakshatraArt names={data.stars} />
              ) : (
                <SuryaChandra variant="night" width={360} height={223} />
              )}
            </div>
          </div>
          <h1 className="m-0 max-w-155 lg:max-w-[min(620px,calc(100%-400px))] font-display text-2xl leading-7.5 font-semibold text-balance text-foreground lg:text-[44px] lg:leading-13 lg:tracking-[-0.01em]">
            {hero.title}
          </h1>
          <p className="m-0 max-w-135 lg:max-w-[min(540px,calc(100%-400px))] text-[15px] leading-5.5 lg:text-lg lg:leading-7">
            {hero.body}
          </p>
          <div className="mt-1.5 flex">
            <Button asChild size="lg" variant={hero.quietCta ? "outline" : "default"}>
              <Link href="/today/reading">
                {hero.cta}
                {hero.quietCta ? null : <ArrowRight className="size-4.5" aria-hidden="true" />}
              </Link>
            </Button>
          </div>
        </div>
      </HeroSky>

      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start lg:gap-8 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="contents lg:flex lg:flex-col lg:gap-5">
          <div className="order-2 mt-2 flex items-center justify-between lg:mt-0">
            <h2 className="m-0 type-title-2">{partner ? "Today for you two" : "Today for you"}</h2>
            <Link
              href="/today/reading"
              className="inline-flex items-center gap-1.5 type-label text-primary no-underline hover:underline"
            >
              Full reading
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="order-2 grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-3 xl:gap-4">
            {daily.cards.map((card) => (
              <section
                key={card.title}
                className="flex flex-col gap-2 rounded-lg border border-border bg-card p-5 lg:p-4 xl:p-5"
              >
                <Badge variant={LABEL_VARIANT[card.label]} className="self-start">
                  {card.label}
                </Badge>
                <h3 className="m-0 type-title-3">{card.title}</h3>
                <p className="m-0 type-body">{card.body}</p>
              </section>
            ))}
          </div>
          <LineCard
            layout="strip"
            className="order-2"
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
          <h2 className="order-2 m-0 mt-2 type-title-2 lg:mt-0">Go deeper</h2>
          <GoDeeper data={data} />
        </div>

        <aside className="contents lg:flex lg:flex-col lg:gap-4">
          <OrbitCard
            data={data}
            onOpen={(step) => step !== "read" && setPanel(step)}
            className="order-1"
          />
          {waiting && partner && theirs ? (
            <NudgeCard
              data={data}
              name={partner.name}
              done={theirs.done}
              onSent={() =>
                show({
                  text: `Sent ${partner.name} a gentle nudge. You can send one a day.`,
                  tone: "info",
                })
              }
              onError={dialog.onError}
            />
          ) : null}
          {partner?.kind === "guest" ? (
            <InviteCard
              initial={partner.name.charAt(0).toUpperCase()}
              title={`${partner.name} isn’t on OrbitUs yet`}
              body={
                daily.lens === "health"
                  ? `Invite ${partner.name} to share the streak.`
                  : `Today’s reading uses ${partner.name}’s chart. Invite ${partner.name} to share the streak.`
              }
              cta={`Invite ${partner.name}`}
              href="/onboarding/partner/invite"
            />
          ) : null}
          {showSetup ? (
            <SetupCard data={data} onOpen={setPanel} />
          ) : partner ? null : (
            <InviteCard
              initial="+"
              title="Your orbit is better with two"
              body={
                data.lenses.vedic
                  ? "Add your partner to see your match and share a streak."
                  : "Add your partner and share a streak."
              }
              cta="Add partner"
              href="/onboarding/partner"
            />
          )}
          {done === 4 ? (
            data.lens === "health" ? null : (
              <SideCard className="order-3 gap-2">
                <Badge variant="western" className="self-start">
                  For reflection
                </Badge>
                <h2 className="m-0 type-title-3">Tonight’s open question</h2>
                <p className="m-0 type-body">{daily.question}</p>
              </SideCard>
            )
          ) : data.talk ? (
            <SideCard className="order-3 gap-2">
              <Badge variant={LABEL_VARIANT[data.talk.label]} className="self-start">
                {data.talk.label}
              </Badge>
              <h2 className="m-0 type-title-3">
                {partner ? "A good time to talk" : "A good time to call someone"}
              </h2>
              <span className="font-display text-[26px] leading-8 font-semibold">
                {data.talk.time}
              </span>
              <span className="text-sm leading-5 text-muted-foreground">{data.talk.note}</span>
              {data.talk.citation ? (
                <span className="text-[13px] leading-4.5 text-muted-foreground">
                  {data.talk.citation}
                </span>
              ) : null}
              {data.place ? (
                <span className="text-[13px] leading-4.5 text-muted-foreground">
                  Times for {data.place.label} ·{" "}
                  <button
                    type="button"
                    onClick={() => setPanel("place")}
                    className="cursor-pointer font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    Change
                  </button>
                </span>
              ) : null}
            </SideCard>
          ) : null}
          <ConstellationCard data={data} linked={linked} onError={dialog.onError} />
        </aside>
      </div>

      {panel === "habit" ? (
        <HabitDialog {...dialog} open onDone={(n) => finish("habit", n)} />
      ) : null}
      {panel === "checkIn" ? (
        <CheckInDialog
          {...dialog}
          open
          onDone={(count, celebrate) => {
            if (celebrate && !steps.checkIn) router.push("/today/celebrate");
            else finish("checkIn", count);
          }}
        />
      ) : null}
      {panel === "card" ? <CardDialog {...dialog} open onDone={(n) => finish("card", n)} /> : null}
      {panel === "birthTime" ? <BirthTimeDialog open onOpenChange={dialog.onOpenChange} /> : null}
      {panel === "lenses" ? (
        <LensesDialog open onOpenChange={dialog.onOpenChange} lenses={data.lenses} />
      ) : null}
      {panel === "place" ? (
        <PlaceDialog open onOpenChange={dialog.onOpenChange} current={data.place?.label ?? null} />
      ) : null}
      {toast}
    </div>
  );
}

function SideCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <section className={cn("flex flex-col rounded-lg border border-border bg-card p-5", className)}>
      {children}
    </section>
  );
}

function PersonRow({ initial, title, body }: { initial: string; title: string; body: string }) {
  return (
    <div className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-chandra-tint text-[15px] font-semibold"
      >
        {initial}
      </span>
      <div className="flex flex-col gap-0.5">
        <h2 className="m-0 font-sans text-[15px] leading-5.5 font-semibold">{title}</h2>
        <span className="text-sm leading-5 text-muted-foreground">{body}</span>
      </div>
    </div>
  );
}

function InviteCard({
  cta,
  href,
  ...person
}: {
  initial: string;
  title: string;
  body: string;
  cta: string;
  href: string;
}) {
  return (
    <SideCard className="order-1 gap-3">
      <PersonRow {...person} />
      <Button asChild variant="outline" size="sm">
        <Link href={href}>{cta}</Link>
      </Button>
    </SideCard>
  );
}

function NudgeCard({
  data,
  name,
  done,
  onSent,
  onError,
}: {
  data: TodayData;
  name: string;
  done: number;
  onSent: () => void;
  onError: (text: string) => void;
}) {
  const [pending, start] = useTransition();
  const sent = data.mine.nudged;
  return (
    <SideCard className="order-1 gap-3">
      <PersonRow
        initial={name.charAt(0).toUpperCase()}
        title={done === 0 ? `${name} hasn’t started yet` : `${name} is on ${done} of 4`}
        body={
          data.hideStreaks
            ? "One kind nudge a day."
            : `Your streak counts once ${name} checks in. One kind nudge a day.`
        }
      />
      <Button
        variant="outline"
        size="sm"
        disabled={sent || pending}
        onClick={() =>
          start(async () => {
            const result = await sendNudge(data.day).catch(() => null);
            if (result?.ok) onSent();
            else onError(result?.error ?? "That didn’t send. Check your connection and try again.");
          })
        }
      >
        <Bell className="size-4.5" aria-hidden="true" />
        {sent ? "Nudge sent today" : "Send a nudge"}
      </Button>
    </SideCard>
  );
}

function SetupCard({ data, onOpen }: { data: TodayData; onOpen: (panel: Panel) => void }) {
  const { vedic, western, health } = data.lenses;
  const showing = [vedic && "Vedic", western && "Western", health && "Relationship health"].filter(
    Boolean,
  );
  const rows: {
    key: string;
    Icon: LucideIcon;
    tint: string;
    title: string;
    body: string;
    panel?: Panel;
  }[] = [
    ...(data.setup.birthTime
      ? []
      : [
          {
            key: "time",
            Icon: Clock,
            tint: "bg-saffron-tint",
            title: "Add your birth time",
            body: "Settles your nakshatra and adds your Lagna",
            panel: "birthTime" as const,
          },
        ]),
    {
      key: "lenses",
      Icon: Eye,
      tint: "bg-chandra-tint",
      title: "Choose your lenses",
      body: `Now showing ${new Intl.ListFormat("en").format(showing as string[])}`,
      panel: "lenses" as const,
    },
    ...(data.setup.partner
      ? []
      : [
          {
            key: "partner",
            Icon: Heart,
            tint: "bg-rose-tint",
            title: "Add your partner",
            body: vedic ? "Their birthday is enough to see your match" : "Share your day together",
          },
        ]),
  ];
  const rowClass =
    "pressable flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-sm py-2.5 text-left text-foreground no-underline focus-visible:outline-2 focus-visible:outline-ring";
  return (
    <SideCard className="order-1 gap-1">
      <h2 className="m-0 type-title-3">Make it yours</h2>
      <p className="m-0 mb-1 text-sm leading-5 text-muted-foreground">
        Each one takes under a minute. Do them whenever you like.
      </p>
      {rows.map(({ key, Icon, tint, title, body, panel }) => {
        const inner = (
          <>
            <span
              className={cn("flex size-9 shrink-0 items-center justify-center rounded-full", tint)}
            >
              <Icon className="size-4.5" aria-hidden="true" />
            </span>
            <span className="flex flex-1 flex-col">
              <span className="text-[15px] leading-5 font-semibold">{title}</span>
              <span className="text-[13px] leading-4.5 text-muted-foreground">{body}</span>
            </span>
            <ChevronRight className="size-4.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          </>
        );
        return (
          <div key={key} className="border-b border-border last:border-b-0">
            {panel ? (
              <button type="button" className={rowClass} onClick={() => onOpen(panel)}>
                {inner}
              </button>
            ) : (
              <Link href="/onboarding/partner" className={rowClass}>
                {inner}
              </Link>
            )}
          </div>
        );
      })}
    </SideCard>
  );
}

/** "8 more shared days to complete Saptapadi." */
export function milestoneLine(orbit: TodayData["orbit"], linked: boolean) {
  const left = orbit.next.days - orbit.stars;
  const days = `${left} more ${linked ? "shared " : ""}${left === 1 ? "day" : "days"}`;
  return orbit.next.name === "Saptapadi"
    ? `${days} to complete Saptapadi.`
    : `${days} to ${orbit.next.name}.`;
}

function ConstellationCard({
  data,
  linked,
  onError,
}: {
  data: TodayData;
  linked: boolean;
  onError: (text: string) => void;
}) {
  const [pending, start] = useTransition();
  const { orbit, hideStreaks } = data;
  const toggle = (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        start(async () => {
          const result = await setHideStreaks(!hideStreaks).catch(() => null);
          if (!result?.ok) onError("That didn’t save. Check your connection and try again.");
        })
      }
      className="cursor-pointer self-start text-[13px] leading-4.5 font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-ring"
    >
      {hideStreaks ? "Show streaks" : "Hide streaks"}
    </button>
  );
  if (hideStreaks)
    return (
      <SideCard className="order-3 gap-1.5">
        <h2 className="m-0 type-title-3">Streaks are hidden</h2>
        <span className="text-sm leading-5 text-muted-foreground">
          Your days still count. Turn them back on whenever you like.
        </span>
        {toggle}
      </SideCard>
    );
  return (
    <SideCard className="order-3 gap-2">
      <div id="constellation" className="flex scroll-mt-6 items-center justify-between">
        <h2 className="m-0 type-title-3">Your constellation</h2>
        <span className="text-[13px] leading-4.5 text-muted-foreground tabular-nums">
          {orbit.stars === 0 ? "Day 1" : `${orbit.stars} of ${orbit.next.days}`}
        </span>
      </div>
      {orbit.stars > 0 ? <Constellation stars={orbit.stars} className="h-auto max-w-full" /> : null}
      <span className="text-sm leading-5 text-muted-foreground">
        {orbit.stars === 0
          ? linked
            ? "Your first star joins on the first day you both check in."
            : "Your first star joins when you check in today."
          : milestoneLine(orbit, linked)}
      </span>
      {toggle}
    </SideCard>
  );
}

function GoDeeper({ data }: { data: TodayData }) {
  const { match, partner, lenses } = data;
  const tiles: { title: string; sub: string; Icon: LucideIcon; tint: string; href?: string }[] = [
    ...(lenses.vedic
      ? [
          {
            title: "Match",
            sub: match ? `${match.score} of ${match.total} gunas` : "Add your partner to see it",
            Icon: Heart,
            tint: "bg-saffron-tint",
            href:
              match && partner
                ? partner.kind === "linked"
                  ? "/linked"
                  : "/partner/added"
                : partner
                  ? "/you/partner"
                  : "/onboarding/partner",
          },
        ]
      : []),
    { title: "Ask Guru", sub: "Coming soon", Icon: MessageCircle, tint: "bg-chandra-tint" },
    { title: "Journal", sub: "Coming soon", Icon: BookOpen, tint: "bg-sindoor-tint" },
    { title: "Explore", sub: "Coming soon", Icon: Globe, tint: "bg-success-tint" },
  ];
  return (
    <div
      className={cn(
        "order-2 grid grid-cols-2 gap-4",
        tiles.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3",
      )}
    >
      {tiles.map(({ title, sub, Icon, tint, href }) => {
        const inner = (
          <>
            <span className={cn("flex size-11 items-center justify-center rounded-[14px]", tint)}>
              <Icon className="size-5.5" aria-hidden="true" />
            </span>
            <span className="text-base leading-6 font-semibold">{title}</span>
            <span className="text-sm leading-5.5 text-muted-foreground">{sub}</span>
          </>
        );
        const box = "flex flex-col gap-2.5 rounded-lg border border-border bg-card p-4.5";
        return href ? (
          <Link
            key={title}
            href={href}
            className={cn(box, "pressable hover-lift text-foreground no-underline")}
          >
            {inner}
          </Link>
        ) : (
          <div key={title} className={box}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}
