/** Each note cites a row in @repo/research; the claim shown must stay inside what the row says. */
export interface ResearchNote {
  id: string;
  findingId: string;
  /** Section title in the reading. */
  title: string;
  /** What the study found, in plain words. */
  claim: string;
  /** "Watch for" on Today, for a couple and for one person. */
  watch: string;
  watchSolo: string;
  /** Health lens: the day's headline and intro. */
  headline: string;
  soloHeadline: string;
  self: string;
  partner: string;
  line: string;
}

export const RESEARCH_NOTES: readonly ResearchNote[] = [
  {
    id: "break",
    findingId: "flooding-break",
    title: "Why a break helps",
    claim:
      "When a fight gets overwhelming, a break of at least 20 minutes gives the body time to settle before you talk again.",
    watch:
      "If a talk gets heated, take a 20-minute break. Say when you’ll be back, then come back.",
    watchSolo: "If something winds you up today, give your body 20 minutes before you reply.",
    headline: "Pause, then come back",
    soloHeadline: "Give it twenty minutes",
    self: "Notice when you start getting worked up: a tight jaw, a louder voice. That is your cue to pause.",
    partner: "Agree on a word with {P} that means “break, not goodbye”.",
    line: "If we get heated: twenty minutes, then a hug.",
  },
  {
    id: "spillover",
    findingId: "work-spillover",
    title: "Why work follows you home",
    claim:
      "On days with difficult moments at work, people showed more anger and withdrawal toward their spouse that evening.",
    watch: "A rough workday can follow you home. Take ten minutes to land before you talk.",
    watchSolo:
      "A rough workday can follow you home. Take ten quiet minutes before the evening starts.",
    headline: "Leave work at the door",
    soloHeadline: "Leave work at the door",
    self: "Give yourself a small ritual between work and home: a walk, a wash, one song.",
    partner: "Ask {P}, “Rough day or okay day?” before anything else.",
    line: "Rough day or okay day? Either way, I’m here.",
  },
  {
    id: "hungry",
    findingId: "glucose-aggression",
    title: "Why dinner comes first",
    claim:
      "In 107 married couples followed for 21 days, lower evening blood sugar went with more aggression toward the spouse.",
    watch: "Hungry talks go badly. Eat first, then bring it up.",
    watchSolo: "Hungry decisions feel harder. Eat first, then choose.",
    headline: "Eat first, talk after",
    soloHeadline: "Eat first, decide after",
    self: "Have a small snack before the evening gets busy.",
    partner: "Bring {P} something to eat before you bring up something big.",
    line: "Food first, feelings after. Dinner at eight?",
  },
  {
    id: "sleep",
    findingId: "sleep-conflict",
    title: "Why sleep matters for two",
    claim: "After a poor night’s sleep, couples had more conflict and handled it less well.",
    watch: "Short on sleep? Keep hard topics for tomorrow and go to bed on time.",
    watchSolo: "Short on sleep? Leave the hard thing for tomorrow.",
    headline: "Protect tonight’s sleep",
    soloHeadline: "Protect tonight’s sleep",
    self: "Pick a lights-out time now, while it is easy to agree with yourself.",
    partner: "Ask {P} how they slept, and go easy if the answer is “badly”.",
    line: "Lights out early tonight. We’ll be nicer tomorrow.",
  },
  {
    id: "good-news",
    findingId: "gable-capitalisation",
    title: "Why good news needs an audience",
    claim:
      "When people respond to a partner’s good news with real interest, both feel more satisfied together.",
    watch: "Good news can pass in a second. When you hear some, stop and ask for the whole story.",
    watchSolo: "Good news can pass in a second. Tell someone yours today.",
    headline: "Make a fuss of good news",
    soloHeadline: "Tell someone your good news",
    self: "Share one good thing from today, however small.",
    partner: "When {P} shares something good, ask, “What was the best part?”",
    line: "Tell me your good news. All of it.",
  },
  {
    id: "thanks",
    findingId: "gordon-gratitude",
    title: "Why thank-yous add up",
    claim:
      "Feeling and saying thank you goes with couples taking better care of their relationship.",
    watch: "Everyday help goes unseen. Name one thing out loud today.",
    watchSolo: "Everyday help goes unseen. Thank someone by name today.",
    headline: "Say the thank-you out loud",
    soloHeadline: "Thank one person today",
    self: "Think of one thing that made this week easier, and who was behind it.",
    partner: "Thank {P} for something specific: what it was, and why it helped.",
    line: "Thank you for the small thing you did. I noticed.",
  },
  {
    id: "thanks-both",
    findingId: "lambert-gratitude",
    title: "Why saying it changes you too",
    claim:
      "People who expressed gratitude to a partner went on to do more to look after the relationship.",
    watch: "A thank-you left unsaid helps no one. Send it before lunch.",
    watchSolo: "A thank-you left unsaid helps no one. Send one before lunch.",
    headline: "Gratitude works both ways",
    soloHeadline: "Send one thank-you",
    self: "Write one thank-you message, and send it before you polish it.",
    partner: "Tell {P} one thing you would miss if they stopped doing it.",
    line: "One thing I’d miss about you: everything small.",
  },
  {
    id: "novel",
    findingId: "self-expansion",
    title: "Why new things bring you closer",
    claim: "Doing something new together raises relationship quality and wellbeing.",
    watch: "The same evening on repeat gets flat. Change one small thing tonight.",
    watchSolo: "The same evening on repeat gets flat. Change one small thing tonight.",
    headline: "Try something new tonight",
    soloHeadline: "Try something new tonight",
    self: "Pick something you have never tried: a dish, a street, a song.",
    partner: "Ask {P} to choose something neither of you has done before.",
    line: "Let’s do one thing we’ve never done. You pick.",
  },
  {
    id: "familiar",
    findingId: "schrage-novel-familiar",
    title: "Why old favourites count",
    claim:
      "Across 390 couples, new shared experiences helped people who like their space, and familiar ones helped people who worry about closeness.",
    watch:
      "You may each want a different kind of evening. One new thing, one old favourite covers both.",
    watchSolo: "Not every evening needs to be new. An old favourite can settle you.",
    headline: "Something new, something familiar",
    soloHeadline: "Go back to an old favourite",
    self: "Notice which you want today: something new, or something you know well.",
    partner: "Ask {P}, “New place or our usual?” and go with the answer.",
    line: "New place or our usual? I’m happy either way.",
  },
  {
    id: "writing",
    findingId: "expressive-writing",
    title: "Why writing helps",
    claim:
      "In one study of dating couples, 77% were still together three months after one of them wrote about the relationship for three days, against 52% who wrote about something else.",
    watch: "Feelings get tangled when they stay in your head. Write three lines tonight.",
    watchSolo: "Feelings get tangled when they stay in your head. Write three lines tonight.",
    headline: "Write three honest lines",
    soloHeadline: "Write three honest lines",
    self: "Set a five-minute timer and write how you feel about your closest relationship. No one else reads it.",
    partner: "Tell {P} one line of what you wrote, if you want to.",
    line: "I wrote about us today. It made me smile.",
  },
  {
    id: "appreciation",
    findingId: "joel-predictors",
    title: "Why feeling valued matters most",
    claim:
      "Across 11,196 couples, feeling that a partner is committed and appreciative said more about how happy people were than either person’s traits.",
    watch: "It is easy to assume they know. Say it anyway.",
    watchSolo: "It is easy to assume people know. Say it anyway.",
    headline: "Let them know they matter",
    soloHeadline: "Let someone know they matter",
    self: "Remember one time this week you felt valued. What did they do?",
    partner: "Tell {P} one thing you are glad about, and mean the whole sentence.",
    line: "In case I haven’t said it today: I’m glad it’s you.",
  },
  {
    id: "how-you-argue",
    findingId: "stanley-conflict",
    title: "Why how beats what",
    claim: "How couples argue says more about how things turn out than what they argue about.",
    watch: "Start soft. “I felt…” opens a door that “You always…” shuts.",
    watchSolo: "Start soft with people today. “I felt…” lands better than “You always…”.",
    headline: "Start softly",
    soloHeadline: "Start softly",
    self: "Before a tricky topic, decide on your first sentence. Make it a kind one.",
    partner: "Begin with “I felt” when you talk to {P} about something hard.",
    line: "Same team, even when we disagree.",
  },
  {
    id: "money",
    findingId: "papp-money",
    title: "Why money talks come back",
    claim:
      "Money disagreements come back more often, and get settled less often, than other topics.",
    watch: "Money talks tend to repeat. Pick one small question and settle just that.",
    watchSolo: "Money worries tend to repeat. Pick one small question and settle just that.",
    headline: "One small money question",
    soloHeadline: "One small money question",
    self: "Write down one money question you would like answered this month.",
    partner: "Ask {P} for fifteen minutes this week, for one money question only.",
    line: "One money question, fifteen minutes, then dessert?",
  },
  {
    id: "bids",
    findingId: "driver-gottman-bids",
    title: "Why small moments count",
    claim:
      "Newlyweds who turned toward each other’s small bids for attention showed more humour and affection even while disagreeing.",
    watch: "“Look at this” is an invitation. Look up when you hear it.",
    watchSolo: "Small hellos count. Look up when someone speaks to you today.",
    headline: "Catch the small moments",
    soloHeadline: "Catch the small moments",
    self: "Notice how often you reach for someone’s attention today.",
    partner: "When {P} shows you something, put your phone down for it.",
    line: "Show me the thing you were going to show me.",
  },
];
