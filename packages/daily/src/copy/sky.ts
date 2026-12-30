/** Traditional natures of the 27 nakshatras (Muhurta Chintamani groups), in plain words. */
type Nature = { word: string; goodFor: string };
const NATURE: Record<string, Nature> = {
  dhruva: { word: "steady", goodFor: "plans, promises and things you want to last" },
  chara: { word: "moving", goodFor: "outings, changes and a breath of fresh air" },
  ugra: { word: "strong", goodFor: "finishing hard tasks and being honest, kindly" },
  mishra: { word: "mixed", goodFor: "everyday work and keeping things ticking" },
  kshipra: { word: "quick", goodFor: "small errands, learning and light-hearted plans" },
  mridu: { word: "gentle", goodFor: "friendship, romance, music and making up" },
  tikshna: { word: "focused", goodFor: "clearing out, deep work and one honest thought" },
};
const GROUPS: Record<string, readonly number[]> = {
  dhruva: [4, 12, 21, 26],
  chara: [7, 15, 22, 23, 24],
  ugra: [2, 10, 11, 20, 25],
  mishra: [3, 16],
  kshipra: [1, 8, 13],
  mridu: [5, 14, 17, 27],
  tikshna: [6, 9, 18, 19],
};

export function nakshatraNature(id: number): Nature {
  const key = Object.keys(GROUPS).find((k) => GROUPS[k]?.includes(id)) ?? "mishra";
  return NATURE[key] as Nature;
}

/** Tara: today's star counted from the birth star. Slow stars are framed as "go gently". */
export const TARA: readonly string[] = [
  "The birth star’s own group comes round today, which tradition keeps for self-care.",
  "Tradition calls today’s star one of plenty, good for asking and receiving.",
  "Tradition suggests going gently today and keeping big starts for another day.",
  "Tradition calls today’s star one of wellbeing, good for home and health.",
  "Tradition suggests patience today: small steps, no rush.",
  "Tradition calls today’s star one of achievement, good for finishing things.",
  "Tradition suggests an easy, low-key day.",
  "Tradition calls today’s star a friend, good for company and kind words.",
  "Tradition calls today’s star a best friend, one of the warmest of the nine.",
];

/** Tithi groups (Nanda, Bhadra, Jaya, Rikta, Purna), repeating every five lunar days. */
export const TITHI_GROUP: readonly string[] = [
  "a joyful lunar day, kept for celebration and new things",
  "a settled lunar day, kept for health and steady work",
  "a lunar day of effort, kept for finishing what you started",
  "a lunar day for clearing out and letting go",
  "a full lunar day, kept for completing and giving thanks",
];

/** The mood of the tropical sign the Moon is in. */
export const WESTERN_MOON: readonly string[] = [
  "quick and direct: say it plainly, then move on",
  "slow and comfortable: good food, soft clothes, no rush",
  "chatty and curious: ask questions, swap stories",
  "tender and homely: stay in, look after your people",
  "warm and playful: give compliments, take a few",
  "practical and helpful: tidy one thing, fix another",
  "fair and friendly: look for the middle ground",
  "deep and private: fewer words, more meaning",
  "open and adventurous: plan a trip, even a small one",
  "steady and hard-working: finish one thing well",
  "friendly and independent: see friends, try something odd",
  "soft and dreamy: music, rest, a slower evening",
];
