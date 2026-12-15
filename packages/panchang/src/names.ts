/**
 * Panchang name tables (English transliteration as Drik Panchang spells them, plus Hindi).
 * Index order is the traditional order; every list is checked for length in test/tables.test.ts.
 */

export type Planet = "Sun" | "Moon" | "Mars" | "Mercury" | "Jupiter" | "Venus" | "Saturn";

export interface Named {
  en: string;
  hi: string;
}

/** Weekday 0 = Sunday, as Date.getDay(). The Vedic day runs sunrise to sunrise. */
export const VARA: readonly (Named & { lord: Planet })[] = [
  { en: "Raviwara", hi: "रविवार", lord: "Sun" },
  { en: "Somawara", hi: "सोमवार", lord: "Moon" },
  { en: "Mangalawara", hi: "मंगलवार", lord: "Mars" },
  { en: "Budhawara", hi: "बुधवार", lord: "Mercury" },
  { en: "Guruwara", hi: "गुरुवार", lord: "Jupiter" },
  { en: "Shukrawara", hi: "शुक्रवार", lord: "Venus" },
  { en: "Shaniwara", hi: "शनिवार", lord: "Saturn" },
];

/** Tithi 1-15 per paksha; 15 is Purnima in Shukla and Amavasya in Krishna. */
export const TITHI: readonly Named[] = [
  { en: "Pratipada", hi: "प्रतिपदा" },
  { en: "Dwitiya", hi: "द्वितीया" },
  { en: "Tritiya", hi: "तृतीया" },
  { en: "Chaturthi", hi: "चतुर्थी" },
  { en: "Panchami", hi: "पंचमी" },
  { en: "Shashthi", hi: "षष्ठी" },
  { en: "Saptami", hi: "सप्तमी" },
  { en: "Ashtami", hi: "अष्टमी" },
  { en: "Navami", hi: "नवमी" },
  { en: "Dashami", hi: "दशमी" },
  { en: "Ekadashi", hi: "एकादशी" },
  { en: "Dwadashi", hi: "द्वादशी" },
  { en: "Trayodashi", hi: "त्रयोदशी" },
  { en: "Chaturdashi", hi: "चतुर्दशी" },
  { en: "Purnima", hi: "पूर्णिमा" },
];
export const AMAVASYA: Named = { en: "Amavasya", hi: "अमावस्या" };

export const PAKSHA = {
  shukla: { en: "Shukla Paksha", hi: "शुक्ल पक्ष" },
  krishna: { en: "Krishna Paksha", hi: "कृष्ण पक्ष" },
} as const;

/** 27 nitya yogas, (Sun + Moon sidereal) / 13°20′. */
export const YOGA: readonly Named[] = [
  { en: "Vishkambha", hi: "विष्कम्भ" },
  { en: "Priti", hi: "प्रीति" },
  { en: "Ayushman", hi: "आयुष्मान" },
  { en: "Saubhagya", hi: "सौभाग्य" },
  { en: "Shobhana", hi: "शोभन" },
  { en: "Atiganda", hi: "अतिगण्ड" },
  { en: "Sukarma", hi: "सुकर्मा" },
  { en: "Dhriti", hi: "धृति" },
  { en: "Shula", hi: "शूल" },
  { en: "Ganda", hi: "गण्ड" },
  { en: "Vriddhi", hi: "वृद्धि" },
  { en: "Dhruva", hi: "ध्रुव" },
  { en: "Vyaghata", hi: "व्याघात" },
  { en: "Harshana", hi: "हर्षण" },
  { en: "Vajra", hi: "वज्र" },
  { en: "Siddhi", hi: "सिद्धि" },
  { en: "Vyatipata", hi: "व्यतीपात" },
  { en: "Variyana", hi: "वरीयान" },
  { en: "Parigha", hi: "परिघ" },
  { en: "Shiva", hi: "शिव" },
  { en: "Siddha", hi: "सिद्ध" },
  { en: "Sadhya", hi: "साध्य" },
  { en: "Shubha", hi: "शुभ" },
  { en: "Shukla", hi: "शुक्ल" },
  { en: "Brahma", hi: "ब्रह्म" },
  { en: "Indra", hi: "इन्द्र" },
  { en: "Vaidhriti", hi: "वैधृति" },
];

/** Seven movable karanas repeat 8 times through half-tithis 2..57. */
export const KARANA_MOVABLE: readonly Named[] = [
  { en: "Bava", hi: "बव" },
  { en: "Balava", hi: "बालव" },
  { en: "Kaulava", hi: "कौलव" },
  { en: "Taitila", hi: "तैतिल" },
  { en: "Gara", hi: "गर" },
  { en: "Vanija", hi: "वणिज" },
  { en: "Vishti", hi: "विष्टि" },
];
/** Fixed karanas: half-tithi 1 (Kimstughna) and 58-60. */
export const KARANA_FIXED = {
  kimstughna: { en: "Kimstughna", hi: "किंस्तुघ्न" },
  shakuni: { en: "Shakuni", hi: "शकुनि" },
  chatushpada: { en: "Chatushpada", hi: "चतुष्पद" },
  naga: { en: "Naga", hi: "नाग" },
} as const;

export type ChoghadiyaName = "Udveg" | "Char" | "Labh" | "Amrit" | "Kaal" | "Shubh" | "Rog";
export type Quality = "good" | "neutral" | "bad";

/** Choghadiya ruler and quality (Drik: Amrit best, Shubh/Labh good, Char neutral, Rog/Kaal/Udveg bad). */
export const CHOGHADIYA: Record<ChoghadiyaName, Named & { lord: Planet; quality: Quality }> = {
  Udveg: { en: "Udveg", hi: "उद्वेग", lord: "Sun", quality: "bad" },
  Char: { en: "Char", hi: "चर", lord: "Venus", quality: "neutral" },
  Labh: { en: "Labh", hi: "लाभ", lord: "Mercury", quality: "good" },
  Amrit: { en: "Amrit", hi: "अमृत", lord: "Moon", quality: "good" },
  Kaal: { en: "Kaal", hi: "काल", lord: "Saturn", quality: "bad" },
  Shubh: { en: "Shubh", hi: "शुभ", lord: "Jupiter", quality: "good" },
  Rog: { en: "Rog", hi: "रोग", lord: "Mars", quality: "bad" },
};

/** Planet order the choghadiya sequence walks through (each step = 6th weekday lord). */
export const CHOGHADIYA_ORDER: readonly ChoghadiyaName[] = [
  "Udveg",
  "Char",
  "Labh",
  "Amrit",
  "Kaal",
  "Shubh",
  "Rog",
];

/** Chaldean order (slowest to fastest); each hora is ruled by the next planet in it. */
export const CHALDEAN: readonly Planet[] = [
  "Saturn",
  "Jupiter",
  "Mars",
  "Sun",
  "Venus",
  "Mercury",
  "Moon",
];

export const PLANET_HI: Record<Planet, string> = {
  Sun: "सूर्य",
  Moon: "चन्द्र",
  Mars: "मंगल",
  Mercury: "बुध",
  Jupiter: "गुरु",
  Venus: "शुक्र",
  Saturn: "शनि",
};
