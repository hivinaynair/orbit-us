/** Modern, kind one-liners for the daily card. Waite's own wording is never shown. */
const MAJOR: Record<string, string> = {
  ar00: "A light step into something new. Say yes to one small adventure.",
  ar01: "You have what you need. Turn one idea into a first step.",
  ar02: "Trust the quiet answer. Listen before you speak today.",
  ar03: "Care in its warmest form. Feed someone, or let yourself be looked after.",
  ar04: "Structure can be kind. Set one clear boundary, gently.",
  ar05: "Old wisdom, used well. Ask someone older how they did it.",
  ar06: "A meeting of equals. Keep the small promises you made this week.",
  ar07: "Two pulls, one direction. Agree on where you are heading first.",
  ar08: "Strength that stays soft. Choose patience once today.",
  ar09: "Time alone that brings you back clearer. Take twenty minutes.",
  ar10: "Things turn. Enjoy what is good, and let the rest move on.",
  ar11: "Fairness, both ways. Share one task more evenly.",
  ar12: "A pause with a view. Look at one old question from the other side.",
  ar13: "A chapter closes to make room. Let go of one habit you have outgrown.",
  ar14: "A little of this, a little of that. Meet in the middle today.",
  ar15: "Notice what has a hold on you. Loosen one knot, starting small.",
  ar16: "A shake-up that clears the air. Rebuild one thing, better.",
  ar17: "Hope, quietly returning. Name one thing you wish for.",
  ar18: "Not everything is clear yet, and that is fine. Ask instead of guessing.",
  ar19: "Plain, easy joy. Go outside together, or call someone who makes you laugh.",
  ar20: "A fresh look at an old story. Forgive one small thing.",
  ar21: "Something is complete. Celebrate it before you start the next.",
};
const SUIT = {
  wa: "energy and shared plans",
  cu: "feelings and closeness",
  sw: "honest words and clear thinking",
  pe: "home, money and daily care",
} as const;
const RANK: Record<string, [string, string]> = {
  ac: ["A fresh start in", "Take the first small step today."],
  "02": ["Balance in", "Ask what would feel fair to both sides."],
  "03": ["Growth in", "Let other people help."],
  "04": ["A steady patch in", "Rest here a moment before you add more."],
  "05": ["A stretch in", "Go kindly, and look for what you both want."],
  "06": ["Give and take in", "Offer something, then accept something."],
  "07": ["A moment to reflect on", "Check it still matters to you, then carry on."],
  "08": ["Movement in", "Keep going. Small effort adds up."],
  "09": ["Nearly there with", "Notice how far you have come."],
  "10": ["A full circle in", "Set one thing down, and enjoy what you built."],
  pa: ["A curious message about", "Stay playful, and ask a beginner’s question."],
  kn: ["A push forward in", "Bring your energy, and check your pace."],
  qu: ["A warm hand with", "Look after yourself as well as you look after others."],
  ki: ["A calm hold on", "Lead by example, not by force."],
};

export function tarotLine(id: string): string {
  const major = MAJOR[id];
  if (major) return major;
  const suit = SUIT[id.slice(0, 2) as keyof typeof SUIT];
  const rank = RANK[id.slice(2)];
  if (!suit || !rank) throw new Error(`No copy for tarot card ${id}`);
  return `${rank[0]} ${suit}. ${rank[1]}`;
}
