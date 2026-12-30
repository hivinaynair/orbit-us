import { dailyCard, fnv1a } from "@repo/content";
import type { DayPanchang } from "@repo/panchang";
import { FINDINGS } from "@repo/research";
import { HABITS } from "./copy/habits";
import { HOUSES, type HouseCopy } from "./copy/houses";
import { QUESTIONS, QUESTIONS_SOLO, TONIGHT, TONIGHT_SOLO } from "./copy/prompts";
import { RESEARCH_NOTES } from "./copy/research";
import { nakshatraNature, TARA, TITHI_GROUP, WESTERN_MOON } from "./copy/sky";
import { tarotLine } from "./copy/tarot";
import { dayNumber } from "./dates";
import { type DailyLens, houseFrom, type NatalPoint, skyToday, taraOf } from "./sky";

export type SourceLabel =
  | "From your charts today"
  | "Research-backed"
  | "For reflection"
  | "Tradition";

export interface DailyPerson {
  name: string;
  /** Null when we don't have a birth date. */
  natal: NatalPoint | null;
}

export interface DailyInput {
  day: string;
  /** Same for both partners, so shared cards match. */
  pairKey: string;
  lens: DailyLens;
  me: DailyPerson;
  partner: DailyPerson | null;
  /** Panchang for the reader's place; null only near the poles. */
  panchang: DayPanchang | null;
  habitSwaps?: number;
}

export interface Section {
  id: string;
  title: string;
  body: string;
}

export interface Daily {
  lens: DailyLens;
  /** "Moon in Rohini"; null for the health lens. */
  moon: string | null;
  hero: { label: SourceLabel; title: string; body: string };
  cards: { label: SourceLabel; title: string; body: string }[];
  line: string;
  reading: {
    label: SourceLabel;
    /** "Shukla Navami", Vedic only. */
    tithi: string | null;
    intro: string;
    sections: Section[];
    research: { title: string; claim: string; citation: string; url: string | null };
  };
  habit: { id: string; title: string; body: string; why: string; citation: string };
  question: string;
  tarot: { id: string; name: string; line: string };
}

function pick<T>(list: readonly T[], n: number): T {
  return list[((n % list.length) + list.length) % list.length] as T;
}

const ORD = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th", "10th", "11th", "12th"];
const ordinal = (n: number) => ORD[n - 1] ?? `${n}th`;
const house = (n: number) => pick(HOUSES, n - 1);

export const citationFor = (id: string) => {
  const f = FINDINGS.find((x) => x.id === id);
  if (!f) throw new Error(`Unknown finding ${id}`);
  return { citation: f.citation, url: f.doi ? `https://doi.org/${f.doi}` : (f.url ?? null) };
};

/**
 * Everything the daily screens say on one day. Deterministic: the same people, day and lens
 * always read the same, and both partners share the headline, line, habit and question.
 */
export function composeDaily(input: DailyInput): Daily {
  const { me, partner, panchang } = input;
  const n = dayNumber(input.day);
  const seed = fnv1a(input.pairKey);
  const them = partner?.name ?? "";
  const say = (s: string) => s.replaceAll("{P}", them);
  // Offsets keep two couples on different cards; +1 a day walks each list without repeats.
  const turn = (salt: number) => n + ((seed >>> salt) % 997);

  const note = pick(RESEARCH_NOTES, turn(0));
  const noteSource = citationFor(note.findingId);
  const habit = pick(HABITS, turn(3) + (input.habitSwaps ?? 0));
  const tonight = partner ? say(pick(TONIGHT, turn(6))) : pick(TONIGHT_SOLO, turn(6));
  const card = dailyCard(`${input.pairKey}:${input.day}`).card;

  const shared = {
    habit: {
      id: habit.id,
      title: partner ? habit.title : (habit.soloTitle ?? habit.title),
      body: partner ? say(habit.body) : habit.soloBody,
      why: habit.why,
      citation: citationFor(habit.findingId).citation,
    },
    question: partner ? pick(QUESTIONS, turn(9)) : pick(QUESTIONS_SOLO, turn(9)),
    tarot: {
      id: card.id,
      // Waite prints "Fortitude"; every modern deck says Strength.
      name: card.name === "Fortitude" ? "Strength" : card.name.replace(" Of ", " of "),
      line: tarotLine(card.id),
    },
  };
  const research = { title: note.title, claim: note.claim, ...noteSource };
  const watch = {
    label: "Research-backed" as const,
    title: "Watch for",
    body: partner ? note.watch : note.watchSolo,
  };
  const reflect = { label: "For reflection" as const, title: "Try tonight", body: tonight };

  // Health lens, or no chart to read: no astrology at all.
  if (input.lens === "health" || !me.natal || !panchang) {
    const title = partner ? note.headline : note.soloHeadline;
    const sections: Section[] = [{ id: "you", title: `For ${me.name}`, body: note.self }];
    if (partner) sections.push({ id: "partner", title: `For ${them}`, body: say(note.partner) });
    return {
      lens: "health",
      moon: null,
      hero: { label: "Research-backed", title, body: watch.body },
      cards: [
        {
          label: "Research-backed",
          title: partner ? "For you two" : "For you",
          body: partner ? say(note.partner) : note.self,
        },
        // The hero already carries the "watch for" line, so this card shows the finding.
        { label: "Research-backed", title: "Good to know", body: note.claim },
        reflect,
      ],
      line: note.line,
      reading: {
        label: "Research-backed",
        tithi: null,
        intro: watch.body,
        sections,
        research,
      },
      ...shared,
    };
  }

  const sky = skyToday(panchang, input.lens);
  const vedic = input.lens === "vedic";
  const signOf = (p: NatalPoint) => (vedic ? p.moonSignId : p.sunSignId);
  const myHouse = houseFrom(signOf(me.natal), sky.moonSignId);
  const theirHouse = partner?.natal ? houseFrom(signOf(partner.natal), sky.moonSignId) : null;
  const mine: HouseCopy = house(myHouse);
  const theirs: HouseCopy | null = theirHouse ? house(theirHouse) : null;

  const myArea = partner ? mine.area : (mine.soloArea ?? mine.area);

  // Both partners must land on the same shared theme, whoever is reading: order by house number.
  const both = theirHouse ? [myHouse, theirHouse].sort((a, b) => a - b) : [myHouse];
  const lead = house(pick(both, n));
  const title = partner ? pick(lead.headlines, turn(12)) : pick(lead.soloHeadlines, turn(12));

  const nature = nakshatraNature(sky.moonNakshatraId);
  const mood = pick(WESTERN_MOON, sky.moonSignId - 1);
  const skyLine = vedic
    ? `${sky.moonIn} is a ${nature.word} star, good for ${nature.goodFor}.`
    : `The Moon in ${sky.moonIn} is ${mood}.`;
  const favours =
    theirs && theirs !== mine
      ? `favours ${mine.area} for you, and ${theirs.area} for ${them}.`
      : theirs
        ? `favours ${mine.area} for you both.`
        : `favours ${myArea} for you.`;
  const from = vedic ? "Moon sign" : "Sun sign";
  const tithiIndex = ((panchang.tithi.index - 1) % 15) % 5;
  const moonIn = `The Moon is in ${sky.moonIn}`;
  const tara = (p: NatalPoint) =>
    vedic ? ` ${pick(TARA, taraOf(p.nakshatraId, sky.moonNakshatraId) - 1)}` : "";

  const sections: Section[] = [
    {
      id: "you",
      title: `For ${me.name}`,
      body: `Today’s Moon is in the ${ordinal(myHouse)} house from your ${from}, which tradition links with ${myArea}. ${pick(mine.self, turn(15))}${tara(me.natal)}`,
    },
  ];
  if (partner && theirs && theirHouse && partner.natal) {
    // Birth stars nine apart share a tara; don't say the same sentence twice.
    const sameTara =
      taraOf(me.natal.nakshatraId, sky.moonNakshatraId) ===
      taraOf(partner.natal.nakshatraId, sky.moonNakshatraId);
    sections.push({
      id: "partner",
      title: `For ${them}`,
      body: `The Moon is in the ${ordinal(theirHouse)} house from ${them}’s ${from}, linked with ${theirs.area}. ${say(pick(theirs.partner, turn(18)))}${sameTara ? "" : tara(partner.natal)}`,
    });
  }

  return {
    lens: input.lens,
    moon: `Moon in ${sky.moonIn}`,
    hero: {
      label: "From your charts today",
      title,
      body: `The Moon in ${sky.moonIn} ${favours}`,
    },
    cards: [
      {
        label: "From your charts today",
        title: partner ? "For you two" : "For you",
        body: `${skyLine} ${partner ? pick(lead.together, turn(21)) : pick(lead.solo, turn(21))}`,
      },
      watch,
      reflect,
    ],
    line: pick(lead.lines, turn(14)),
    reading: {
      label: "From your charts today",
      tithi: vedic ? tithiName(panchang) : null,
      intro: vedic
        ? `${moonIn}, a ${nature.word} star tradition keeps for ${nature.goodFor}. ${tithiName(panchang)} is ${pick(TITHI_GROUP, tithiIndex)}.`
        : `${moonIn}, and the mood is ${mood}. ${partner ? pick(lead.together, turn(21)) : pick(lead.solo, turn(21))}`,
      sections,
      research,
    },
    ...shared,
  };
}

/** "Shukla Navami"; Purnima and Amavasya stand alone. */
export function tithiName(p: DayPanchang): string {
  return p.tithi.en === "Purnima" || p.tithi.en === "Amavasya"
    ? p.tithi.en
    : `${p.tithi.paksha.en.replace(" Paksha", "")} ${p.tithi.en}`;
}

/** One sentence on tomorrow's Moon, for the finished state. */
export function tomorrowLine(tomorrow: DayPanchang, lens: "vedic" | "western"): string {
  const sky = skyToday(tomorrow, lens);
  const nature = nakshatraNature(sky.moonNakshatraId);
  return lens === "vedic"
    ? `Tomorrow the Moon is in ${sky.moonIn}, a ${nature.word} star good for ${nature.goodFor}.`
    : `Tomorrow the Moon is in ${sky.moonIn}: ${pick(WESTERN_MOON, sky.moonSignId - 1)}.`;
}

/** What today's nakshatra is good for, for the Panchang step. */
export function panchangLine(p: DayPanchang): string {
  const nature = nakshatraNature(p.nakshatra.id);
  return `${p.nakshatra.en} is a ${nature.word} star, kept for ${nature.goodFor}.`;
}
