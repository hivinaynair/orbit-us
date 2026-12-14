/**
 * Practise (partner role-play) scenarios. The research supplies the coaching moves; astrology can
 * only add flavour for astrology-lens users. `findings` ids refer to @repo/research FINDINGS.
 * Persona comes from the user's own description of their partner, never from signs.
 */
export interface Scenario {
  id: string;
  title: string;
  titleHi: string;
  /** Opening line the simulated partner might say. */
  opener: string;
  /** Behaviours the feedback looks for, in plain words. */
  moves: string[];
  /** Things the feedback gently flags. */
  avoid: string[];
  findings: string[];
}

export const SCENARIOS: readonly Scenario[] = [
  {
    id: "disagreements",
    title: "Disagreements",
    titleHi: "मतभेद",
    opener: "You said you'd call and you didn't. Again.",
    moves: [
      'Soft start-up: "I feel ... about ... I need ..."',
      'Name one specific event instead of "you always"',
      'Offer a repair phrase ("Can we start over?")',
      "Agree a break signal and come back after at least 20 minutes",
    ],
    avoid: [
      "Criticism of character",
      "Contempt or eye-rolling words",
      "Defensiveness",
      "Shutting down",
    ],
    findings: ["stanley-conflict", "gottman-dissolution", "gottman-timing", "flooding-break"],
  },
  {
    id: "dates",
    title: "Planning a date",
    titleHi: "डेट की योजना",
    opener: "We never do anything fun any more.",
    moves: [
      "Suggest something new to both of you, or a cosy favourite, depending on what helps your partner",
      "Celebrate one piece of good news with real enthusiasm",
      "Agree 20 minutes with phones away",
    ],
    avoid: ["Dismissing the feeling", "Keeping score of past dates"],
    findings: ["self-expansion", "schrage-novel-familiar", "gable-capitalisation"],
  },
  {
    id: "money",
    title: "Money and planning",
    titleHi: "पैसा और योजना",
    opener: "Why did you spend that much without asking me?",
    moves: [
      "Suggest a monthly money talk with an agenda",
      "Share one money value from your childhood",
      "Agree a spending limit that needs no asking",
    ],
    avoid: ["Blame about past purchases", "Hiding spending"],
    findings: ["papp-money", "stanley-conflict"],
  },
  {
    id: "work_stress",
    title: "Work stress",
    titleHi: "काम का तनाव",
    opener: "I don't want to talk. Today was awful.",
    moves: [
      "Offer 20 minutes to unwind before talking",
      'Ask: "Do you want solutions or support?"',
      "Thank them for one concrete thing they did",
    ],
    avoid: ["Jumping to fixes", "Taking the bad mood personally"],
    findings: ["work-spillover", "gordon-gratitude"],
  },
  {
    id: "family",
    title: "Family and in-laws",
    titleHi: "परिवार और ससुराल",
    opener: "Your mother said it again, and you just stayed quiet.",
    moves: [
      "Agree your position together, in private, before family events",
      "Each of you handles requests from your own family",
      "Protect weekly time that is just the two of you",
    ],
    avoid: ["Taking sides against your partner in front of family", "Comparing families"],
    findings: ["india-marital"],
  },
];
