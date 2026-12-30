/** Step 2. Every habit rests on a row in @repo/research. {P} is the partner's name. */
export interface Habit {
  id: string;
  findingId: string;
  title: string;
  body: string;
  soloTitle?: string;
  soloBody: string;
  why: string;
}

const BIDS =
  "Newlyweds who answered each other’s small bids for attention stayed warmer in disagreements.";
const THANKS = "Saying thank you goes with couples taking better care of what they have.";
const NEWS = "Real interest in a partner’s good news makes both people more satisfied.";
const NOVEL = "Doing something new together raises relationship quality and wellbeing.";
const WORK = "Hard moments at work tend to show up as distance at home the same evening.";
const SLEEP = "After poor sleep, couples have more conflict and handle it less well.";
const HOW = "How couples talk through a disagreement matters more than the topic.";
const WRITE = "Writing about a relationship for three days helped more couples stay together.";
const VALUED = "Feeling appreciated is one of the strongest signs of a happy relationship.";
const FOOD = "Lower evening blood sugar went with more aggression between spouses.";
const FAMILIAR = "Familiar shared time helps people who worry about closeness.";

export const HABITS: readonly Habit[] = [
  {
    id: "curious",
    findingId: "driver-gottman-bids",
    title: "Ask one curious question",
    body: "Not about plans or chores. Something like: “What made you laugh today?”",
    soloBody:
      "Ask a friend or colleague something that isn’t about work: “What made you laugh today?”",
    why: BIDS,
  },
  {
    id: "thank-specific",
    findingId: "gordon-gratitude",
    title: "Say one specific thank-you",
    body: "Name what {P} did and why it helped. “Thanks for making chai, it saved my morning.”",
    soloBody: "Name what someone did and why it helped. A message counts.",
    why: THANKS,
  },
  {
    id: "best-part",
    findingId: "gable-capitalisation",
    title: "Ask for the best part",
    body: "When {P} mentions something good, ask, “What was the best part?” and stay with it.",
    soloBody: "When someone mentions good news, ask, “What was the best part?” and stay with it.",
    why: NEWS,
  },
  {
    id: "landing",
    findingId: "work-spillover",
    title: "Take ten minutes to land",
    body: "Before you talk about the day, each take ten quiet minutes: a wash, a stretch, a song.",
    soloBody: "Between work and evening, take ten quiet minutes: a wash, a stretch, a song.",
    why: WORK,
  },
  {
    id: "new-thing",
    findingId: "self-expansion",
    title: "Do one new thing together",
    body: "A dish, a street, a game. Small counts, as long as it is new to both of you.",
    soloTitle: "Do one new thing",
    soloBody: "A dish, a street, a song. Small counts, as long as it is new to you.",
    why: NOVEL,
  },
  {
    id: "look-up",
    findingId: "driver-gottman-bids",
    title: "Look up when they speak",
    body: "For today, put the phone face down whenever {P} starts talking.",
    soloTitle: "Look up when people speak",
    soloBody: "For today, put the phone face down whenever someone starts talking to you.",
    why: BIDS,
  },
  {
    id: "same-bedtime",
    findingId: "sleep-conflict",
    title: "Go to bed on time",
    body: "Pick a lights-out time together and keep it, screens off.",
    soloBody: "Pick a lights-out time and keep it, screens off.",
    why: SLEEP,
  },
  {
    id: "soft-start",
    findingId: "stanley-conflict",
    title: "Start one sentence with “I felt”",
    body: "Use it for something small today, so it comes easily when it matters.",
    soloBody: "Use it for something small today, so it comes easily when it matters.",
    why: HOW,
  },
  {
    id: "three-lines",
    findingId: "expressive-writing",
    title: "Write three lines about you two",
    body: "What felt good this week, and what you want more of. Just for you.",
    soloTitle: "Write three lines",
    soloBody: "What felt good this week, and what you want more of. Just for you.",
    why: WRITE,
  },
  {
    id: "say-valued",
    findingId: "joel-predictors",
    title: "Tell them why they matter",
    body: "One sentence to {P}, starting with “I’m glad you…”.",
    soloTitle: "Tell someone why they matter",
    soloBody: "One sentence to someone close, starting with “I’m glad you…”.",
    why: VALUED,
  },
  {
    id: "eat-first",
    findingId: "glucose-aggression",
    title: "Eat before you talk",
    body: "Keep anything serious for after dinner tonight.",
    soloBody: "Keep anything serious for after you have eaten tonight.",
    why: FOOD,
  },
  {
    id: "old-favourite",
    findingId: "schrage-novel-familiar",
    title: "Bring back an old favourite",
    body: "The song, snack or show that is yours. Fifteen minutes is plenty.",
    soloBody: "A song, snack or show you love. Fifteen minutes is plenty.",
    why: FAMILIAR,
  },
  {
    id: "thank-again",
    findingId: "lambert-gratitude",
    title: "Thank them for something old",
    body: "Pick something {P} did months ago that you still think about.",
    soloTitle: "Thank someone for something old",
    soloBody: "Pick something a person did months ago that you still think about.",
    why: THANKS,
  },
  {
    id: "proper-hello",
    findingId: "driver-gottman-bids",
    title: "Say a proper hello",
    body: "When you next see or call {P}, give the first minute your full attention.",
    soloBody: "Give the first minute of your next call or visit your full attention.",
    why: BIDS,
  },
  {
    id: "share-good",
    findingId: "gable-capitalisation",
    title: "Share one good thing",
    body: "Tell {P} one good moment from today before you mention anything else.",
    soloBody: "Tell someone one good moment from today before you mention anything else.",
    why: NEWS,
  },
  {
    id: "short-walk",
    findingId: "self-expansion",
    title: "Take a new route",
    body: "Walk somewhere you have not been together, even two streets away.",
    soloBody: "Walk somewhere you have not been, even two streets away.",
    why: NOVEL,
  },
  {
    id: "one-question-money",
    findingId: "papp-money",
    title: "Settle one small money thing",
    body: "One bill or one question. Stop after fifteen minutes.",
    soloBody: "One bill or one question. Stop after fifteen minutes.",
    why: "Money topics come back more often and get settled less than others.",
  },
];
