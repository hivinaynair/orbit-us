/**
 * Indian helplines for the distress/abuse flow. Every number checked on an official or the
 * operator's own site on CHECKED_ON. Re-check before each release: numbers and hours change.
 * Show as tap-to-call; 112 first for immediate danger.
 */
export type HelplineTopic = "emergency" | "mental-health" | "women-safety" | "cyber" | "child";

export interface Helpline {
  id: string;
  name: string;
  /** Digits to dial (tel: link). */
  dial: string;
  display: string;
  hours: string;
  topics: HelplineTopic[];
  languages: string;
  source: string;
  operator: "government" | "ngo";
}

export const HELPLINES_CHECKED_ON = "2026-12-14";

export const HELPLINES: readonly Helpline[] = [
  {
    id: "erss-112",
    name: "Emergency (police, fire, ambulance)",
    dial: "112",
    display: "112",
    hours: "24x7",
    topics: ["emergency", "women-safety"],
    languages: "Hindi, English and state languages",
    source: "https://112.gov.in/",
    operator: "government",
  },
  {
    id: "tele-manas",
    name: "Tele-MANAS (mental health)",
    dial: "14416",
    display: "14416 or 1-800-891-4416",
    hours: "24x7",
    topics: ["mental-health"],
    languages: "20+ Indian languages",
    source: "https://telemanas.mohfw.gov.in/",
    operator: "government",
  },
  {
    id: "women-181",
    name: "Women Helpline",
    dial: "181",
    display: "181",
    hours: "24x7",
    topics: ["women-safety"],
    languages: "State language, Hindi, English",
    source: "https://wcd.gov.in/",
    operator: "government",
  },
  {
    id: "ncw-whatsapp",
    name: "National Commission for Women (domestic violence)",
    dial: "7827170170",
    display: "78271 70170",
    hours: "24x7",
    topics: ["women-safety"],
    languages: "Hindi, English",
    source: "https://ncw.gov.in/",
    operator: "government",
  },
  {
    id: "women-police-1091",
    name: "Women Police Helpline",
    dial: "1091",
    display: "1091",
    hours: "24x7",
    topics: ["women-safety", "emergency"],
    languages: "State language, Hindi, English",
    source: "https://wcd.gov.in/",
    operator: "government",
  },
  {
    id: "cyber-1930",
    name: "Cyber Crime Helpline",
    dial: "1930",
    display: "1930",
    hours: "24x7",
    topics: ["cyber"],
    languages: "Hindi, English",
    source: "https://cybercrime.gov.in/",
    operator: "government",
  },
  {
    id: "childline-1098",
    name: "Childline",
    dial: "1098",
    display: "1098",
    hours: "24x7",
    topics: ["child"],
    languages: "Hindi, English and state languages",
    source: "https://wcd.gov.in/",
    operator: "government",
  },
  {
    id: "icall",
    name: "iCALL (TISS counselling)",
    dial: "9152987821",
    display: "91529 87821",
    hours: "Mon-Sat, 8 AM-9 PM",
    topics: ["mental-health"],
    languages: "Hindi, English, Marathi and more",
    source: "https://icallhelpline.org/",
    operator: "ngo",
  },
  {
    id: "vandrevala",
    name: "Vandrevala Foundation",
    dial: "+919999666555",
    display: "+91 99996 66555",
    hours: "24x7 (call or WhatsApp)",
    topics: ["mental-health"],
    languages: "Hindi, English and more",
    source: "https://www.vandrevalafoundation.com/",
    operator: "ngo",
  },
  {
    id: "kiran",
    name: "KIRAN (mental health rehabilitation)",
    dial: "18005990019",
    display: "1800-599-0019",
    hours: "24x7",
    topics: ["mental-health"],
    languages: "13 languages",
    source: "https://depwd.gov.in/",
    operator: "government",
  },
];

/** Helplines for a topic, 24x7 government lines first. */
export function helplinesFor(topic: HelplineTopic): Helpline[] {
  const rank = (h: Helpline) =>
    (h.operator === "government" ? 0 : 1) + (h.hours.startsWith("24x7") ? 0 : 2);
  return HELPLINES.filter((h) => h.topics.includes(topic)).sort((a, b) => rank(a) - rank(b));
}
