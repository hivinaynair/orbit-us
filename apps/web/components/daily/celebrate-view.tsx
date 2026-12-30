"use client";

import { type Milestone, nextMilestone } from "@repo/daily/streak";
import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { HeroSky } from "@repo/ui/hero-sky";
import { SuryaChandra } from "@repo/ui/surya-chandra";
import { Share } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Constellation } from "./constellation";
import { ShareDialog } from "./line-share";

const CONFETTI = [
  { left: "8%", top: "14%", size: 8, colour: "bg-saffron", delay: "0s" },
  { left: "90%", top: "9%", size: 6, colour: "bg-chandra", delay: "0.4s" },
  { left: "78%", top: "34%", size: 10, colour: "bg-sindoor", delay: "0.8s" },
  { left: "16%", top: "52%", size: 6, colour: "bg-success", delay: "0.2s" },
  { left: "92%", top: "64%", size: 8, colour: "bg-saffron", delay: "0.6s" },
  { left: "6%", top: "82%", size: 9, colour: "bg-saffron", delay: "1s", wide: true },
  { left: "30%", top: "22%", size: 5, colour: "bg-sindoor", delay: "0.5s" },
] as const;

function words(
  stars: number,
  milestone: Milestone | null,
  partner: string | null,
  hideStreaks: boolean,
) {
  const days = `${stars} ${stars === 1 ? "day" : "days"}`;
  if (milestone?.name === "Saptapadi")
    return {
      title: "Saptapadi",
      body: partner
        ? "21 days together. Seven steps, three times over. Your constellation is complete."
        : "21 days. Seven steps, three times over. Your constellation is complete.",
    };
  if (hideStreaks)
    return { title: "You both showed up", body: "One more star in your constellation." };
  const next = nextMilestone(stars);
  const left = next.days - stars;
  const more = `${left} more ${partner ? "shared " : ""}${left === 1 ? "day" : "days"} to ${next.name}.`;
  if (milestone?.days === 7) return { title: "Your first week", body: `7 stars so far. ${more}` };
  return {
    title: `${days} in orbit`,
    body:
      stars === 1
        ? `The first star in your constellation. ${more}`
        : `One more star in your constellation. ${more}`,
  };
}

export function CelebrateView({
  stars,
  milestone,
  partner,
  hideStreaks,
}: {
  stars: number;
  milestone: Milestone | null;
  partner: string | null;
  hideStreaks: boolean;
}) {
  const [sharing, setSharing] = useState(false);
  const { title, body } = words(stars, milestone, partner, hideStreaks);
  return (
    <HeroSky>
      {CONFETTI.map((dot) => (
        <span
          key={dot.left}
          aria-hidden="true"
          className={`animate-twinkle absolute rounded-full ${dot.colour} ${"wide" in dot ? "max-sm:hidden" : ""}`}
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
            animationDelay: dot.delay,
          }}
        />
      ))}
      <div className="flex min-h-[calc(100dvh-64px)] flex-col items-center gap-3.5 px-5 pt-10 pb-6 text-center sm:justify-center sm:gap-4 sm:py-16">
        <div className="flex flex-1 flex-col items-center justify-center gap-3.5 sm:flex-none sm:gap-4">
          <div className="animate-pop-in w-60 sm:w-85">
            <SuryaChandra pose="celebrate" variant="night" width={340} height={210} />
          </div>
          {milestone ? <Badge>Milestone</Badge> : null}
          {partner ? (
            <span className="text-sm leading-5 font-semibold text-muted-foreground sm:text-base sm:text-foreground">
              You and {partner} both checked in
            </span>
          ) : null}
          <h1 className="m-0 font-display text-[32px] leading-10 font-semibold text-balance sm:text-[56px] sm:leading-16 sm:tracking-[-0.01em]">
            {title}
          </h1>
          <p className="m-0 max-w-140 text-[15px] leading-5.5 text-balance sm:text-[19px] sm:leading-7.25">
            {body}
          </p>
          <Constellation
            stars={stars}
            width={420}
            height={110}
            className="my-2 h-auto w-75 max-w-full sm:w-105"
          />
        </div>
        <div className="flex gap-3 max-sm:w-full max-sm:flex-col">
          <Button asChild size="lg">
            <Link href="/today">
              {milestone?.name === "Saptapadi" ? "Start the next one" : "Back to today"}
            </Link>
          </Button>
          <Button variant="ghost" size="lg" onClick={() => setSharing(true)}>
            <Share className="size-4.5" aria-hidden="true" />
            {partner ? `Share with ${partner}` : "Share"}
          </Button>
        </div>
      </div>
      <ShareDialog
        open={sharing}
        onOpenChange={setSharing}
        title={partner ? "Send it over" : "Share your star"}
        line={
          hideStreaks
            ? "One more star for us today ✨"
            : partner
              ? `${stars} ${stars === 1 ? "day" : "days"} in orbit, you and me ✨`
              : `${stars} days in orbit ✨`
        }
        source="From OrbitUs"
      />
    </HeroSky>
  );
}
