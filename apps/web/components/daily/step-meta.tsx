import { BookOpen, GalleryHorizontalEnd, Heart, MessageCircle, Sparkle, Sun } from "lucide-react";
import type { StepId, TodayData } from "@/lib/daily/types";

/** Title, one-line hint and icon for each step, worded for the person's lens. */
export function stepMeta(data: TodayData, step: StepId) {
  const { lens, daily, partner } = data;
  switch (step) {
    case "read":
      return lens === "health"
        ? {
            title: "Today’s note",
            hint: `1 min · ${daily.reading.research.title}`,
            Icon: BookOpen,
          }
        : { title: "Read the sky", hint: `1 min · ${daily.moon}`, Icon: Sun };
    case "habit":
      return { title: "Today’s habit", hint: daily.habit.title, Icon: Sparkle };
    case "checkIn":
      return { title: "Check in", hint: "How did today feel?", Icon: Heart };
    case "card":
      if (lens === "vedic")
        return {
          title: "Today’s Panchang",
          hint: "Tithi, nakshatra and a good hour",
          Icon: GalleryHorizontalEnd,
        };
      if (lens === "western")
        return {
          title: "Today’s card",
          hint: "One tarot card to think with",
          Icon: GalleryHorizontalEnd,
        };
      return {
        title: "Today’s question",
        hint:
          partner?.kind === "linked"
            ? `Answer to see what ${partner.name} said`
            : "One small question to think about",
        Icon: MessageCircle,
      };
  }
}
