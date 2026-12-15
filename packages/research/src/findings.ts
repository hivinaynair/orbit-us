/**
 * Research findings OrbitUs cites in advice, scores and copy. Every DOI here was resolved on
 * Crossref (14 Dec 2026, none retracted); test/findings.test.ts checks each against the saved
 * Crossref record (first author and year). Claims are short paraphrases for product use, not
 * quotes. Show the citation wherever a finding drives advice.
 *
 * evidence:
 *  - strong: meta-analysis, large multi-sample study or RCT
 *  - moderate: single well-designed peer-reviewed study
 *  - practitioner: widely used clinical guidance without a direct peer-reviewed test
 *  - null: peer-reviewed evidence of NO effect (used to frame astrology as reflection)
 */

export type Evidence = "strong" | "moderate" | "practitioner" | "null";

export type Feature =
  | "health-score"
  | "check-in"
  | "guru"
  | "practise"
  | "journal"
  | "talk-time"
  | "simulator"
  | "personality"
  | "attachment"
  | "dates"
  | "city-wfh"
  | "astrology-framing"
  | "safety";

export interface Finding {
  id: string;
  area: string;
  claim: string;
  /** Headline number, when the product shows one. */
  stat?: string;
  citation: string;
  doi?: string;
  url?: string;
  evidence: Evidence;
  useIn: Feature[];
}

export const FINDINGS: readonly Finding[] = [
  {
    id: "joel-predictors",
    area: "Predictors",
    claim:
      "The strongest self-report predictors of relationship quality are perceived partner commitment, appreciation, sexual satisfaction, perceived partner satisfaction and conflict. Relationship variables explained far more than either partner's individual traits.",
    stat: "43 datasets, 11,196 couples; relationship variables up to ~45% of satisfaction variance vs ~21% for individual traits",
    citation: "Joel et al. 2020, PNAS",
    doi: "10.1073/pnas.1917036117",
    evidence: "strong",
    useIn: ["health-score", "check-in"],
  },
  {
    id: "dyrenforth-similarity",
    area: "Personality",
    claim:
      "Being similar in Big Five personality adds little to satisfaction beyond each person's own traits.",
    stat: "3 national samples",
    citation: "Dyrenforth et al. 2010, JPSP",
    doi: "10.1037/a0020385",
    evidence: "strong",
    useIn: ["personality"],
  },
  {
    id: "scheppingen-actor-partner",
    area: "Personality",
    claim: "Actor and partner effects of personality outweigh similarity effects on well-being.",
    stat: "4,464 couples, response-surface analysis",
    citation: "van Scheppingen et al. 2019, JPSP",
    doi: "10.1037/pspp0000211",
    evidence: "strong",
    useIn: ["personality"],
  },
  {
    id: "malouff-big-five",
    area: "Personality",
    claim:
      "Lower neuroticism and higher agreeableness, conscientiousness and extraversion in a partner go with higher relationship satisfaction.",
    stat: "Meta-analysis, 19 samples, 3,848 people",
    citation: "Malouff et al. 2010, Journal of Research in Personality",
    doi: "10.1016/j.jrp.2009.09.004",
    evidence: "strong",
    useIn: ["personality"],
  },
  {
    id: "visser-traits-mates",
    area: "Personality",
    claim:
      "Recent review: own low neuroticism and high conscientiousness and agreeableness predict satisfaction; similarity correlations are positive but weak.",
    citation: "Visser & Bedard 2025, Current Opinion in Psychology",
    doi: "10.1016/j.copsyc.2025.102053",
    evidence: "strong",
    useIn: ["personality"],
  },
  {
    id: "grossmann-ml-matching",
    area: "Personality",
    claim:
      "Relationship-specific traits such as attachment predicted future relationship quality better than general personality.",
    citation: "Großmann et al. 2019, PLOS ONE",
    doi: "10.1371/journal.pone.0213569",
    evidence: "moderate",
    useIn: ["personality", "attachment"],
  },
  {
    id: "mccrae-costa-mbti",
    area: "Personality",
    claim:
      "The four type letters line up with four Big Five traits (E/I with extraversion, S/N with openness, T/F with agreeableness, J/P with conscientiousness). Neuroticism has no letter.",
    stat: "E/I r≈.74, S/N r≈.72, T/F r≈.44, J/P r≈.49",
    citation: "McCrae & Costa 1989, Journal of Personality",
    doi: "10.1111/j.1467-6494.1989.tb00759.x",
    evidence: "strong",
    useIn: ["personality"],
  },
  {
    id: "candel-attachment-meta",
    area: "Attachment",
    claim:
      "Insecure attachment lowers relationship satisfaction, avoidance more than anxiety, and one's own attachment matters more than the partner's.",
    citation: "Candel & Turliuc 2019, Personality and Individual Differences (meta-analysis)",
    doi: "10.1016/j.paid.2019.04.037",
    evidence: "strong",
    useIn: ["attachment"],
  },
  {
    id: "conradi-attachment-similarity",
    area: "Attachment",
    claim: "Similar attachment between partners partly buffers the effects of insecurity.",
    citation: "Conradi, Noordhof & Kamphuis 2021, JMFT",
    doi: "10.1111/jmft.12477",
    evidence: "moderate",
    useIn: ["attachment"],
  },
  {
    id: "schrage-novel-familiar",
    area: "Attachment",
    claim: "Novel shared experiences help avoidant partners; familiar ones help anxious partners.",
    stat: "3 diary studies, 390 couples",
    citation: "Schrage et al. 2026, Social Psychological and Personality Science",
    doi: "10.1177/19485506251411438",
    evidence: "moderate",
    useIn: ["dates", "attachment"],
  },
  {
    id: "attachment-prevalence",
    area: "Attachment",
    claim:
      "In a US national sample about 59% described themselves as secure, 25% avoidant, 11% anxious.",
    citation: "Mickelson, Kessler & Shaver 1997, JPSP",
    doi: "10.1037/0022-3514.73.5.1092",
    evidence: "moderate",
    useIn: ["attachment"],
  },
  {
    id: "hazan-shaver",
    area: "Attachment",
    claim:
      "Romantic love can be understood as an attachment process with secure, anxious and avoidant styles.",
    citation: "Hazan & Shaver 1987, JPSP",
    doi: "10.1037/0022-3514.52.3.511",
    evidence: "strong",
    useIn: ["attachment"],
  },
  {
    id: "stanley-conflict",
    area: "Conflict",
    claim:
      "How couples argue predicts outcomes more than what they argue about; money is a top topic.",
    citation: "Stanley, Markman & Whitton 2002, Family Process",
    doi: "10.1111/j.1545-5300.2002.00659.x",
    evidence: "moderate",
    useIn: ["simulator", "practise"],
  },
  {
    id: "gottman-dissolution",
    area: "Conflict",
    claim:
      "Criticism, defensiveness, contempt and stonewalling during conflict, with physiological arousal, predicted later separation.",
    citation: "Gottman & Levenson 1992, JPSP",
    doi: "10.1037/0022-3514.63.2.221",
    evidence: "moderate",
    useIn: ["simulator", "practise"],
  },
  {
    id: "gottman-timing",
    area: "Conflict",
    claim:
      "Negative affect during conflict predicted early divorce; lack of positive affect predicted later divorce over 14 years.",
    citation: "Gottman & Levenson 2000, Journal of Marriage and Family",
    doi: "10.1111/j.1741-3737.2000.00737.x",
    evidence: "moderate",
    useIn: ["simulator"],
  },
  {
    id: "driver-gottman-bids",
    area: "Conflict",
    claim:
      "Newlyweds who turned toward each other's everyday bids for attention showed more humour and affection during conflict.",
    stat: "Popular summary: couples still married 6 years later turned toward bids 86% of the time vs 33% for those who divorced (Gottman, not in this paper)",
    citation: "Driver & Gottman 2004, Family Process",
    doi: "10.1111/j.1545-5300.2004.00024.x",
    evidence: "moderate",
    useIn: ["check-in", "guru"],
  },
  {
    id: "flooding-break",
    area: "Conflict",
    claim:
      "When one partner is flooded during a fight, take a break of at least 20 minutes before resuming; heart rate takes about that long to settle.",
    citation: "Gottman Institute clinical guidance (Gottman 1994, Why Marriages Succeed or Fail)",
    url: "https://www.gottman.com/blog/the-6-things-that-predict-divorce/",
    evidence: "practitioner",
    useIn: ["simulator", "practise", "guru"],
  },
  {
    id: "papp-money",
    area: "Money",
    claim: "Money conflicts are more recurrent and less often resolved than other topics.",
    citation: "Papp, Cummings & Goeke-Morey 2009, Family Relations",
    doi: "10.1111/j.1741-3729.2008.00537.x",
    evidence: "moderate",
    useIn: ["simulator"],
  },
  {
    id: "work-spillover",
    area: "Work",
    claim:
      "On days with negative work interactions, people show more anger and withdrawal toward their spouse that evening.",
    citation: "Story & Repetti 2006, Journal of Family Psychology",
    doi: "10.1037/0893-3200.20.4.690",
    evidence: "moderate",
    useIn: ["talk-time", "simulator"],
  },
  {
    id: "glucose-aggression",
    area: "Talk timing",
    claim: "Lower evening blood glucose went with more aggression toward one's spouse.",
    stat: "107 married couples over 21 days",
    citation: "Bushman et al. 2014, PNAS",
    doi: "10.1073/pnas.1400619111",
    evidence: "moderate",
    useIn: ["talk-time"],
  },
  {
    id: "sleep-conflict",
    area: "Talk timing",
    claim: "After poor sleep, couples had more conflict and handled it worse.",
    citation: "Gordon & Chen 2014, Social Psychological and Personality Science",
    doi: "10.1177/1948550613488952",
    evidence: "moderate",
    useIn: ["talk-time"],
  },
  {
    id: "chronotype",
    area: "Talk timing",
    claim:
      "People differ widely in daily timing (chronotype); mid-sleep on free days is a practical measure.",
    citation: "Roenneberg, Wirz-Justice & Merrow 2003, Journal of Biological Rhythms",
    doi: "10.1177/0748730402239679",
    evidence: "strong",
    useIn: ["talk-time", "city-wfh"],
  },
  {
    id: "gable-capitalisation",
    area: "Positive",
    claim: "Active, constructive responses to a partner's good news raise satisfaction.",
    citation: "Gable et al. 2004, JPSP",
    doi: "10.1037/0022-3514.87.2.228",
    evidence: "moderate",
    useIn: ["check-in", "guru"],
  },
  {
    id: "gordon-gratitude",
    area: "Positive",
    claim: "Feeling and expressing gratitude promotes relationship maintenance.",
    citation: "Gordon et al. 2012, JPSP",
    doi: "10.1037/a0028723",
    evidence: "moderate",
    useIn: ["check-in"],
  },
  {
    id: "lambert-gratitude",
    area: "Positive",
    claim: "Expressing gratitude to a partner leads to more relationship maintenance behaviour.",
    citation: "Lambert & Fincham 2011, Emotion",
    doi: "10.1037/a0021557",
    evidence: "moderate",
    useIn: ["check-in"],
  },
  {
    id: "self-expansion",
    area: "Positive",
    claim: "Shared novel, self-expanding activities raise relationship quality and well-being.",
    citation: "Aron & Tomlinson 2026, Behavioral Sciences",
    doi: "10.3390/bs16050700",
    evidence: "moderate",
    useIn: ["dates"],
  },
  {
    id: "expressive-writing",
    area: "Journal",
    claim:
      "Writing about one's relationship for three days made couples more likely to still be together three months later.",
    stat: "77% vs 52% still dating",
    citation: "Slatcher & Pennebaker 2006, Psychological Science",
    doi: "10.1111/j.1467-9280.2006.01762.x",
    evidence: "moderate",
    useIn: ["journal"],
  },
  {
    id: "ourrelationship-2016",
    area: "Interventions",
    claim: "A self-guided online programme improved relationship satisfaction versus a waitlist.",
    stat: "d = 0.69, national RCT",
    citation: "Doss et al. 2016, JCCP",
    doi: "10.1037/ccp0000063",
    evidence: "strong",
    useIn: ["guru", "practise"],
  },
  {
    id: "ourrelationship-2020",
    area: "Interventions",
    claim:
      "Online programmes improved relationship functioning for distressed low-income couples, sustained 6-12 months.",
    stat: "742 couples, d ≈ 0.4-0.5",
    citation: "Doss et al. 2020, JCCP",
    doi: "10.1037/ccp0000479",
    evidence: "strong",
    useIn: ["guru"],
  },
  {
    id: "rehearsal-chi",
    area: "Interventions",
    claim: "Practising a conflict with a simulated partner reduced escalating replies afterwards.",
    stat: "67% fewer escalating replies",
    citation: "Shaikh et al. 2024, CHI",
    doi: "10.1145/3613904.3642159",
    evidence: "moderate",
    useIn: ["practise"],
  },
  {
    id: "llm-suicide-inconsistency",
    area: "Safety",
    claim:
      "General chatbots answered suicide-risk questions inconsistently at intermediate risk, so a dedicated safety check is needed.",
    citation: "McBain et al. 2025, Psychiatric Services",
    doi: "10.1176/appi.ps.20250086",
    evidence: "moderate",
    useIn: ["safety", "guru"],
  },
  {
    id: "india-marital",
    area: "India",
    claim:
      "Indian marital conflict centres on money, in-laws, children and chores within joint-family structures.",
    citation: "Mendiratta, Singh & Kumar 2026, Annals of Neurosciences (narrative review)",
    doi: "10.1177/09727531261491529",
    evidence: "moderate",
    useIn: ["simulator", "guru"],
  },
  {
    id: "commute-separation",
    area: "City/WFH",
    claim: "Couples where one partner commutes 45+ minutes had higher separation risk.",
    stat: "~40% higher risk (Swedish registers)",
    citation: "Sandow 2014, Urban Studies",
    doi: "10.1177/0042098013498280",
    evidence: "moderate",
    useIn: ["city-wfh"],
  },
  {
    id: "astrology-sweden",
    area: "Astrology",
    claim:
      "Sun-sign compatibility showed no link with marriage or divorce in Swedish population registers.",
    citation: "Helgertz & Scott 2020, Genus",
    doi: "10.1186/s41118-020-00103-5",
    evidence: "null",
    useIn: ["astrology-framing"],
  },
  {
    id: "astrology-silverman",
    area: "Astrology",
    claim: "Sign compatibility was unrelated to divorce in 2,978 married and 478 divorced couples.",
    citation: "Silverman 1971, Journal of Psychology",
    doi: "10.1080/00223980.1971.9916861",
    evidence: "null",
    useIn: ["astrology-framing"],
  },
  {
    id: "csi-validation",
    area: "Measures",
    claim:
      "The Couples Satisfaction Index measures satisfaction more precisely than older scales; the 4-item version has a 13.5 cut-off for notable dissatisfaction.",
    citation: "Funk & Rogge 2007, Journal of Family Psychology",
    doi: "10.1037/0893-3200.21.4.572",
    evidence: "strong",
    useIn: ["health-score"],
  },
  {
    id: "ecr-s-validation",
    area: "Measures",
    claim: "The 12-item ECR short form measures attachment anxiety and avoidance reliably.",
    citation: "Wei et al. 2007, Journal of Personality Assessment",
    doi: "10.1080/00223890701268041",
    evidence: "strong",
    useIn: ["attachment"],
  },
  {
    id: "ecr-r-irt",
    area: "Measures",
    claim: "Attachment is best measured as two continuous dimensions (anxiety, avoidance).",
    citation: "Fraley, Waller & Brennan 2000, JPSP",
    doi: "10.1037/0022-3514.78.2.350",
    evidence: "strong",
    useIn: ["attachment"],
  },
  {
    id: "mini-ipip",
    area: "Measures",
    claim: "The 20-item Mini-IPIP measures the Big Five briefly with acceptable reliability.",
    citation: "Donnellan et al. 2006, Psychological Assessment",
    doi: "10.1037/1040-3590.18.2.192",
    evidence: "strong",
    useIn: ["personality"],
  },
  {
    id: "ipip-public-domain",
    area: "Measures",
    claim: "IPIP items are in the public domain and free for commercial use.",
    citation: "Goldberg et al. 2006, Journal of Research in Personality",
    doi: "10.1016/j.jrp.2005.08.007",
    evidence: "strong",
    useIn: ["personality"],
  },
];
