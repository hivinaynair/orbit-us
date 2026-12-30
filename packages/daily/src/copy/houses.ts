/**
 * What tradition links with each house the Moon passes through, counted from a person's Moon sign
 * (Vedic) or Sun sign (Western). Suggestions only: never a forecast about the partner.
 * {P} is the partner's name.
 */
export interface HouseCopy {
  /** Fits "favours …" and "lights up …". */
  area: string;
  /** Used when there is no partner, if the shared wording assumes one. */
  soloArea?: string;
  headlines: readonly [string, string, string];
  soloHeadlines: readonly [string, string];
  /** Tips addressed to the reader about themselves. */
  self: readonly [string, string, string];
  /** What the reader can do for the partner. */
  partner: readonly [string, string, string];
  together: readonly [string, string, string];
  solo: readonly [string, string];
  lines: readonly [string, string, string];
}

export const HOUSES: readonly HouseCopy[] = [
  {
    area: "fresh starts",
    headlines: [
      "Start something small together",
      "A good day to begin again",
      "Say how you feel, simply",
    ],
    soloHeadlines: ["Start one small thing", "A day to check in with yourself"],
    self: [
      "Notice your mood before you plan the day. Name it in one word, then carry on.",
      "Pick one thing that is just for you, and do it before noon.",
      "Your own pace is a good guide today. Say yes to what feels like you.",
    ],
    partner: [
      "Ask {P} how the day feels so far, and let the answer be short.",
      "Give {P} a little room to set the pace today.",
      "Tell {P} one thing you like about who they are, not what they do.",
    ],
    together: [
      "Begin one small thing you have both been putting off.",
      "Share one word each for today’s mood over chai.",
      "Pick tonight’s plan in under a minute, and enjoy how easy that was.",
    ],
    solo: ["Begin one small thing you have been putting off.", "Name today’s mood in one word."],
    lines: [
      "New day, small start, same us.",
      "Whatever today brings, I am glad it is with you.",
      "One word for your day so far? I’ll go first.",
    ],
  },
  {
    area: "family, food and saving",
    headlines: ["Good food, kind words", "A day for home comforts", "Count what you already have"],
    soloHeadlines: ["Eat well, spend slowly", "Count what you already have"],
    self: [
      "Cook or order something that tastes like home.",
      "Look over one bill or saving goal while you feel steady.",
      "Your words carry warmth today. Use them on someone you love.",
    ],
    partner: [
      "Make {P}’s favourite snack, or have it waiting.",
      "Ask {P} about a meal they loved as a child.",
      "Thank {P} for one thing they bring to your home.",
    ],
    together: [
      "Eat one meal today with both phones in another room.",
      "Pick one small thing to save for, together.",
      "Call someone in the family and say hello as a pair.",
    ],
    solo: ["Eat one meal today without your phone.", "Set aside a little for something you want."],
    lines: [
      "Dinner tonight, phones away, just us?",
      "You make ordinary days taste better.",
      "Home is wherever we are eating.",
    ],
  },
  {
    area: "talk, short trips and small plans",
    headlines: [
      "A good day to plan together",
      "Talk it through, lightly",
      "Make a plan you both like",
    ],
    soloHeadlines: ["Make one clear plan", "Say it in a message"],
    self: [
      "Words come easily today. Send the message you have been drafting in your head.",
      "Write down three things to do, then do the smallest one.",
      "Take a short walk or a new route. A change of scene helps you think.",
    ],
    partner: [
      "Ask {P} what they are looking forward to this month.",
      "Send {P} a voice note instead of a text.",
      "Offer {P} two plans and let them choose.",
    ],
    together: [
      "Plan one weekend outing and put a date on it.",
      "Take a ten-minute walk and talk about nothing important.",
      "Make a short list for the week and split it fairly.",
    ],
    solo: ["Plan one outing and put a date on it.", "Take a ten-minute walk on a new route."],
    lines: [
      "Let’s plan something to look forward to.",
      "Ten-minute walk after dinner? I’ll bring the gossip.",
      "Tell me one thing I don’t know about your week.",
    ],
  },
  {
    area: "home, rest and family",
    headlines: ["Come home early to each other", "A soft evening at home", "Keep tonight simple"],
    soloHeadlines: ["Keep tonight simple", "Make your corner cosy"],
    self: [
      "Tidy one corner of your home and sit in it.",
      "Rest counts as progress today. Take the slower option once.",
      "Call home, or someone who feels like it.",
    ],
    partner: [
      "Take one chore off {P}’s list without mentioning it.",
      "Ask {P} what would make tonight feel restful.",
      "Give {P} ten quiet minutes when they walk in.",
    ],
    together: [
      "Keep tonight at home: one show, one blanket, no plans.",
      "Fix one small thing in the house together.",
      "Look at old photos for ten minutes.",
    ],
    solo: ["Keep tonight at home, with no plans.", "Fix one small thing in the house."],
    lines: [
      "Tonight, let’s do nothing, together.",
      "You feel like home.",
      "Save me a seat on the sofa.",
    ],
  },
  {
    area: "play, romance and ideas",
    headlines: ["Make room for play tonight", "Flirt a little today", "Laugh first, plan later"],
    soloHeadlines: ["Do one fun thing", "Make something, badly if needed"],
    self: [
      "Do one thing today only because it is fun.",
      "Share an idea early, before it is perfect.",
      "Wear or play something that makes you smile.",
    ],
    partner: [
      "Send {P} something that made you laugh.",
      "Suggest a small date to {P}, even if it is just ice cream.",
      "Tell {P} what first made you notice them.",
    ],
    together: [
      "Play one round of anything tonight. Loser makes chai.",
      "Go somewhere small this evening, just because.",
      "Swap songs: one each, no skipping.",
    ],
    solo: ["Play, draw or sing for ten minutes tonight.", "Go somewhere small, just because."],
    lines: [
      "Ice cream later? This is a serious question.",
      "You still make me smile for no reason.",
      "One round of cards tonight. Loser makes chai.",
    ],
  },
  {
    area: "routine, health and helping out",
    headlines: [
      "Small help goes a long way",
      "Look after each other today",
      "Clear one thing off the list",
    ],
    soloHeadlines: ["Clear one thing off the list", "Look after your body today"],
    self: [
      "Finish one small task that has been bothering you.",
      "Drink water, move a little, sleep on time.",
      "Ask for help with one thing. It lets people in.",
    ],
    partner: [
      "Ask {P}, “What is one thing I can take off your plate?”",
      "Remind {P} to take a break, then take it with them.",
      "Do {P}’s least favourite chore today.",
    ],
    together: [
      "Pick one chore and race through it side by side.",
      "Stretch or walk together for ten minutes.",
      "Agree on one small routine to try this week.",
    ],
    solo: ["Pick one chore and set a ten-minute timer.", "Stretch or walk for ten minutes."],
    lines: [
      "What is one thing I can take off your plate today?",
      "Drink water. Eat something. I’m on your team.",
      "Thank you for all the small things you do.",
    ],
  },
  {
    area: "partnership and meeting halfway",
    soloArea: "people close to you and meeting halfway",
    headlines: [
      "Meet each other halfway",
      "Today is about the two of you",
      "Listen a little longer",
    ],
    soloHeadlines: ["Reach out to one person", "Listen a little longer"],
    self: [
      "Let someone else choose today, and enjoy not deciding.",
      "Say what you need in one clear sentence.",
      "Notice one thing a person close to you does well, and tell them.",
    ],
    partner: [
      "Ask {P} what they need more of this week, then just listen.",
      "Let {P} pick, all evening.",
      "Tell {P} one way they make your life easier.",
    ],
    together: [
      "Swap one request each, and say yes to both.",
      "Sit facing each other for ten minutes tonight. Phones away.",
      "Look at the week ahead and find one evening that is yours.",
    ],
    solo: [
      "Message one person you have been meaning to call.",
      "Say what you need in one clear line.",
    ],
    lines: [
      "Still my favourite person to share a day with.",
      "Your choice tonight. Anything you like.",
      "Tell me what you need more of this week. I’m listening.",
    ],
  },
  {
    area: "deeper feelings and trust",
    headlines: ["Go gently, go deeper", "A quiet, honest talk", "Trust grows in small moments"],
    soloHeadlines: ["Go gently with yourself", "Write it down first"],
    self: [
      "If something sits heavy, write three lines about it first.",
      "Go slowly today. Not everything needs an answer.",
      "Let one old annoyance go, on purpose.",
    ],
    partner: [
      "Ask {P} one gentle question, and leave a long pause.",
      "Hold {P}’s hand for a minute without saying anything.",
      "Keep one small promise to {P} today.",
    ],
    together: [
      "Share one thing you have not said out loud lately.",
      "Hug for twenty slow seconds tonight.",
      "Tell each other one thing that helped you feel safe this year.",
    ],
    solo: [
      "Write three honest lines, for your eyes only.",
      "Let one old annoyance go, on purpose.",
    ],
    lines: [
      "You can tell me anything, any time.",
      "No fixing tonight. Just listening.",
      "I feel safe with you.",
    ],
  },
  {
    area: "hopes, learning and travel",
    headlines: [
      "Dream a little further ahead",
      "Look up and look ahead",
      "Learn something together",
    ],
    soloHeadlines: ["Dream a little further ahead", "Learn one new thing"],
    self: [
      "Read or watch one thing that stretches you.",
      "Say one hope out loud, even a big one.",
      "Visit or remember a place that gives you peace.",
    ],
    partner: [
      "Ask {P} about a place they still want to see.",
      "Tell {P} one thing you have learned from them.",
      "Back one of {P}’s dreams with a small question.",
    ],
    together: [
      "Name one place you want to go in the next year.",
      "Teach each other one small thing tonight.",
      "Visit somewhere peaceful this week, even for ten minutes.",
    ],
    solo: [
      "Name one place you want to go in the next year.",
      "Spend ten minutes learning something new.",
    ],
    lines: [
      "If we could go anywhere next year, where?",
      "I like the future more with you in it.",
      "Teach me something tonight.",
    ],
  },
  {
    area: "work and long-term goals",
    headlines: ["Cheer each other on today", "Good work, shared well", "Back each other’s goals"],
    soloHeadlines: ["Do the one thing that matters", "Take pride in good work"],
    self: [
      "Do the most important thing first, before messages.",
      "Tell someone about a win, even a small one.",
      "Set a clear stopping time, and keep it.",
    ],
    partner: [
      "Ask {P} what went well at work, and ask a second question.",
      "Send {P} one line of encouragement before noon.",
      "Celebrate a small win of {P}’s tonight.",
    ],
    together: [
      "Tell each other one thing you are proud of this week.",
      "Pick one goal for the month and one first step.",
      "Finish work on time tonight, both of you.",
    ],
    solo: ["Write down one thing you are proud of this week.", "Pick one goal and one first step."],
    lines: [
      "Proud of you today. That’s the message.",
      "How did it go? Tell me the good part first.",
      "Finish on time tonight. I miss you.",
    ],
  },
  {
    area: "friends, wishes and good news",
    headlines: ["Share the good news", "A day for friends and wishes", "Let people in today"],
    soloHeadlines: ["Share one bit of good news", "Say yes to company"],
    self: [
      "Message a friend you have been thinking about.",
      "Write down one wish. Make it specific.",
      "Let someone do you a small favour.",
    ],
    partner: [
      "When {P} shares something good, ask to hear all of it.",
      "Suggest seeing {P}’s friends this week.",
      "Ask {P} for one wish for the two of you.",
    ],
    together: [
      "Invite a couple you both like for chai this week.",
      "Share one bit of good news each, however small.",
      "Write one wish for the year and stick it somewhere.",
    ],
    solo: [
      "Message a friend you have been thinking about.",
      "Write down one wish. Make it specific.",
    ],
    lines: [
      "Tell me something good that happened today.",
      "You are my favourite good news.",
      "One wish for us this year. What is yours?",
    ],
  },
  {
    area: "quiet, sleep and letting go",
    headlines: [
      "Slow down together tonight",
      "An early night does wonders",
      "Less talk, more rest",
    ],
    soloHeadlines: ["Slow down tonight", "An early night does wonders"],
    self: [
      "Leave one thing undone today, happily.",
      "Take ten minutes alone, without a screen.",
      "Sleep half an hour earlier than usual.",
    ],
    partner: [
      "Let {P} have a slow start or an early night.",
      "Dim the lights and put on something {P} finds calming.",
      "Say goodnight to {P} properly, not from behind a screen.",
    ],
    together: [
      "Put both phones to charge outside the bedroom tonight.",
      "Go to bed at the same time.",
      "Sit quietly together for five minutes. It counts.",
    ],
    solo: [
      "Charge your phone outside the bedroom tonight.",
      "Sit quietly for five minutes. It counts.",
    ],
    lines: [
      "Early night? I’ll switch off the lights.",
      "No plans tonight. Just rest, and you.",
      "Sleep well. Tomorrow can wait.",
    ],
  },
];
