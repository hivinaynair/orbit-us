/**
 * Validated questionnaires, word for word from their sources (checked 14 Dec 2026):
 *  - CSI-4: Funk & Rogge 2007 (doi 10.1037/0893-3200.21.4.572); items and anchors from the
 *    CSI-32 form, 4-item subset and 13.5 cut-off from the CSI-4 scoring note.
 *  - ECR-S: Wei, Russell, Mallinckrodt & Vogel 2007 (doi 10.1080/00223890701268041).
 *  - Mini-IPIP: Donnellan et al. 2006, items from ipip.ori.org/MiniIPIPKey.htm.
 *  - IPIP Big-Five Factor Markers, 50 items: ipip.ori.org/newBigFive5broadKey.htm.
 * Do not reword items: validity depends on the exact text. Translations need their own validation.
 */

export type Trait = "E" | "A" | "C" | "N" | "O";

export interface Choice {
  value: number;
  label: string;
}

export interface Item {
  id: string;
  text: string;
  /** +1 scored as answered, -1 reverse-scored. */
  key: 1 | -1;
  /** Which subscale or trait the item belongs to. */
  dimension: string;
  /** Response options; when absent, the instrument's shared scale is used. */
  choices?: Choice[];
}

export interface Instrument {
  id: string;
  name: string;
  citation: string;
  doi?: string;
  url: string;
  instructions: string;
  scale: Choice[];
  items: Item[];
  license: string;
  /** False until written permission for commercial use is on file. */
  commercialUseCleared: boolean;
}

const TRUE6 = [
  "Not at all true",
  "A little true",
  "Somewhat true",
  "Mostly true",
  "Almost completely true",
  "Completely true",
].map((label, value) => ({ value, label }));
const EXTENT6 = [
  "Not at all",
  "A little",
  "Somewhat",
  "Mostly",
  "Almost completely",
  "Completely",
].map((label, value) => ({ value, label }));

export const CSI4: Instrument = {
  id: "csi4",
  name: "Couples Satisfaction Index (CSI-4)",
  citation: "Funk & Rogge 2007, Journal of Family Psychology",
  doi: "10.1037/0893-3200.21.4.572",
  url: "https://www.researchgate.net/publication/299432417_The_Couples_Satisfaction_Index_CSI-4",
  instructions: "Answer for your relationship as it is now.",
  scale: TRUE6,
  items: [
    {
      id: "csi4_1",
      text: "Please indicate the degree of happiness, all things considered, of your relationship.",
      key: 1,
      dimension: "satisfaction",
      choices: [
        "Extremely unhappy",
        "Fairly unhappy",
        "A little unhappy",
        "Happy",
        "Very happy",
        "Extremely happy",
        "Perfect",
      ].map((label, value) => ({ value, label })),
    },
    {
      id: "csi4_2",
      text: "I have a warm and comfortable relationship with my partner.",
      key: 1,
      dimension: "satisfaction",
      choices: TRUE6,
    },
    {
      id: "csi4_3",
      text: "How rewarding is your relationship with your partner?",
      key: 1,
      dimension: "satisfaction",
      choices: EXTENT6,
    },
    {
      id: "csi4_4",
      text: "In general, how satisfied are you with your relationship?",
      key: 1,
      dimension: "satisfaction",
      choices: EXTENT6,
    },
  ],
  license:
    "Free for research and clinical use (Rogge lab). Commercial use: ask the authors before launch.",
  commercialUseCleared: false,
};

const AGREE7 = [
  "Strongly disagree",
  "Disagree",
  "Slightly disagree",
  "Neutral",
  "Slightly agree",
  "Agree",
  "Strongly agree",
].map((label, i) => ({ value: i + 1, label }));

const ecr = (n: number, text: string, dimension: "anxiety" | "avoidance", key: 1 | -1): Item => ({
  id: `ecrs_${n}`,
  text,
  key,
  dimension,
});

export const ECRS: Instrument = {
  id: "ecrs",
  name: "Experiences in Close Relationships, Short Form (ECR-S)",
  citation: "Wei, Russell, Mallinckrodt & Vogel 2007, Journal of Personality Assessment",
  doi: "10.1080/00223890701268041",
  url: "https://drrebeccajorgensen.com/wp-content/uploads/2017/03/ECR-S.pdf",
  instructions:
    "The following statements concern how you feel in romantic relationships. We are interested in how you generally experience relationships, not just in what is happening in a current relationship. Respond to each statement by indicating how much you agree or disagree with it.",
  scale: AGREE7,
  items: [
    ecr(1, "It helps to turn to my romantic partner in times of need.", "avoidance", -1),
    ecr(2, "I need a lot of reassurance that I am loved by my partner.", "anxiety", 1),
    ecr(3, "I want to get close to my partner, but I keep pulling back.", "avoidance", 1),
    ecr(4, "I find that my partner(s) don't want to get as close as I would like.", "anxiety", 1),
    ecr(
      5,
      "I turn to my partner for many things, including comfort and reassurance.",
      "avoidance",
      -1,
    ),
    ecr(6, "My desire to be very close sometimes scares people away.", "anxiety", 1),
    ecr(7, "I try to avoid getting too close to my partner.", "avoidance", 1),
    ecr(8, "I do not often worry about being abandoned.", "anxiety", -1),
    ecr(9, "I usually discuss my problems and concerns with my partner.", "avoidance", -1),
    ecr(
      10,
      "I get frustrated if romantic partners are not available when I need them.",
      "anxiety",
      1,
    ),
    ecr(11, "I am nervous when partners get too close to me.", "avoidance", 1),
    ecr(
      12,
      "I worry that romantic partners won't care about me as much as I care about them.",
      "anxiety",
      1,
    ),
  ],
  license:
    "Published for research use. Commercial use: ask the authors (Meifen Wei) before launch.",
  commercialUseCleared: false,
};

const ACCURATE5 = [
  "Very inaccurate",
  "Moderately inaccurate",
  "Neither accurate nor inaccurate",
  "Moderately accurate",
  "Very accurate",
].map((label, i) => ({ value: i + 1, label }));
const IPIP_INSTRUCTIONS =
  "Describe yourself as you generally are now, not as you wish to be in the future. Describe yourself as you honestly see yourself, compared with other people you know of the same sex as you are, and roughly your same age.";

const ip = (id: string, text: string, dimension: Trait, key: 1 | -1): Item => ({
  id,
  text,
  key,
  dimension,
});

/** Mini-IPIP, in the published administration order (E, A, C, N, I cycling). Scored as
 * Neuroticism (N), so the N items are keyed toward neuroticism. */
export const MINI_IPIP: Instrument = {
  id: "mini_ipip",
  name: "Mini-IPIP (20 items)",
  citation: "Donnellan, Oswald, Baird & Lucas 2006, Psychological Assessment",
  doi: "10.1037/1040-3590.18.2.192",
  url: "https://ipip.ori.org/MiniIPIPKey.htm",
  instructions: IPIP_INSTRUCTIONS,
  scale: ACCURATE5,
  items: [
    ip("mini_1", "Am the life of the party.", "E", 1),
    ip("mini_2", "Sympathize with others' feelings.", "A", 1),
    ip("mini_3", "Get chores done right away.", "C", 1),
    ip("mini_4", "Have frequent mood swings.", "N", 1),
    ip("mini_5", "Have a vivid imagination.", "O", 1),
    ip("mini_6", "Don't talk a lot.", "E", -1),
    ip("mini_7", "Am not interested in other people's problems.", "A", -1),
    ip("mini_8", "Often forget to put things back in their proper place.", "C", -1),
    ip("mini_9", "Am relaxed most of the time.", "N", -1),
    ip("mini_10", "Am not interested in abstract ideas.", "O", -1),
    ip("mini_11", "Talk to a lot of different people at parties.", "E", 1),
    ip("mini_12", "Feel others' emotions.", "A", 1),
    ip("mini_13", "Like order.", "C", 1),
    ip("mini_14", "Get upset easily.", "N", 1),
    ip("mini_15", "Have difficulty understanding abstract ideas.", "O", -1),
    ip("mini_16", "Keep in the background.", "E", -1),
    ip("mini_17", "Am not really interested in others.", "A", -1),
    ip("mini_18", "Make a mess of things.", "C", -1),
    ip("mini_19", "Seldom feel blue.", "N", -1),
    ip("mini_20", "Do not have a good imagination.", "O", -1),
  ],
  license: "Public domain (IPIP). Free for any use, including commercial.",
  commercialUseCleared: true,
};

const B5: [Trait, 1 | -1, string][] = [
  ["E", 1, "Am the life of the party."],
  ["A", -1, "Feel little concern for others."],
  ["C", 1, "Am always prepared."],
  ["N", 1, "Get stressed out easily."],
  ["O", 1, "Have a rich vocabulary."],
  ["E", -1, "Don't talk a lot."],
  ["A", 1, "Am interested in people."],
  ["C", -1, "Leave my belongings around."],
  ["N", -1, "Am relaxed most of the time."],
  ["O", -1, "Have difficulty understanding abstract ideas."],
  ["E", 1, "Feel comfortable around people."],
  ["A", -1, "Insult people."],
  ["C", 1, "Pay attention to details."],
  ["N", 1, "Worry about things."],
  ["O", 1, "Have a vivid imagination."],
  ["E", -1, "Keep in the background."],
  ["A", 1, "Sympathize with others' feelings."],
  ["C", -1, "Make a mess of things."],
  ["N", -1, "Seldom feel blue."],
  ["O", -1, "Am not interested in abstract ideas."],
  ["E", 1, "Start conversations."],
  ["A", -1, "Am not interested in other people's problems."],
  ["C", 1, "Get chores done right away."],
  ["N", 1, "Am easily disturbed."],
  ["O", 1, "Have excellent ideas."],
  ["E", -1, "Have little to say."],
  ["A", 1, "Have a soft heart."],
  ["C", -1, "Often forget to put things back in their proper place."],
  ["N", 1, "Get upset easily."],
  ["O", -1, "Do not have a good imagination."],
  ["E", 1, "Talk to a lot of different people at parties."],
  ["A", -1, "Am not really interested in others."],
  ["C", 1, "Like order."],
  ["N", 1, "Change my mood a lot."],
  ["O", 1, "Am quick to understand things."],
  ["E", -1, "Don't like to draw attention to myself."],
  ["A", 1, "Take time out for others."],
  ["C", -1, "Shirk my duties."],
  ["N", 1, "Have frequent mood swings."],
  ["O", 1, "Use difficult words."],
  ["E", 1, "Don't mind being the center of attention."],
  ["A", 1, "Feel others' emotions."],
  ["C", 1, "Follow a schedule."],
  ["N", 1, "Get irritated easily."],
  ["O", 1, "Spend time reflecting on things."],
  ["E", -1, "Am quiet around strangers."],
  ["A", 1, "Make people feel at ease."],
  ["C", 1, "Am exacting in my work."],
  ["N", 1, "Often feel blue."],
  ["O", 1, "Am full of ideas."],
];

/** IPIP Big-Five Factor Markers, 50 items, scored toward Neuroticism (Emotional Stability reversed). */
export const IPIP50: Instrument = {
  id: "ipip50",
  name: "IPIP Big-Five Factor Markers (50 items)",
  citation: "Goldberg 1992; IPIP (Goldberg et al. 2006)",
  doi: "10.1016/j.jrp.2005.08.007",
  url: "https://ipip.ori.org/newBigFive5broadKey.htm",
  instructions: IPIP_INSTRUCTIONS,
  scale: ACCURATE5,
  items: B5.map(([dimension, key, text], i) => ip(`ipip50_${i + 1}`, text, dimension, key)),
  license: "Public domain (IPIP). Free for any use, including commercial.",
  commercialUseCleared: true,
};

export const INSTRUMENTS = {
  csi4: CSI4,
  ecrs: ECRS,
  mini_ipip: MINI_IPIP,
  ipip50: IPIP50,
} as const;
