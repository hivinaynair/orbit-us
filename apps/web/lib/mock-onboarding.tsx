"use client";

import { createContext, type ReactNode, useContext, useState } from "react";

export type AppLanguage = "en" | "hi" | "hinglish";

export interface BirthDetails {
  name: string;
  dob: string;
  time: string;
  approxTimeLabel: string | null;
  place: string;
  placeSelected: boolean;
}

export interface LensSelection {
  vedic: boolean;
  western: boolean;
  health: boolean;
}

export interface ConsentPreferences {
  journal: boolean;
  shareWithPartner: boolean;
  usageStats: boolean;
}

export interface PlaceOption {
  id: string;
  city: string;
  region: string;
  fullLabel: string;
}

export const MOCK_PLACES: PlaceOption[] = [
  {
    id: "kochi-in",
    city: "Kochi",
    region: "Kerala, India · IST",
    fullLabel: "Kochi, Kerala, India",
  },
  {
    id: "kochi-jp",
    city: "Kochi",
    region: "Kōchi Prefecture, Japan · JST",
    fullLabel: "Kōchi, Japan",
  },
  {
    id: "kochadai",
    city: "Kochadai",
    region: "Madurai, Tamil Nadu · IST",
    fullLabel: "Kochadai, Tamil Nadu, India",
  },
  {
    id: "kocharampatti",
    city: "Kocharampatti",
    region: "Tamil Nadu · IST",
    fullLabel: "Kocharampatti, Tamil Nadu, India",
  },
  {
    id: "pune",
    city: "Pune",
    region: "Maharashtra, India · IST",
    fullLabel: "Pune, Maharashtra, India",
  },
  {
    id: "mumbai",
    city: "Mumbai",
    region: "Maharashtra, India · IST",
    fullLabel: "Mumbai, Maharashtra, India",
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    region: "Karnataka, India · IST",
    fullLabel: "Bengaluru, Karnataka, India",
  },
  {
    id: "delhi",
    city: "New Delhi",
    region: "Delhi, India · IST",
    fullLabel: "New Delhi, Delhi, India",
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    region: "Telangana, India · IST",
    fullLabel: "Hyderabad, Telangana, India",
  },
  {
    id: "chennai",
    city: "Chennai",
    region: "Tamil Nadu, India · IST",
    fullLabel: "Chennai, Tamil Nadu, India",
  },
];

export const APPROX_TIME_OPTIONS = [
  { id: "early-morning", label: "Early morning", range: "4 AM to 8 AM", sampleTime: "06:00 AM" },
  { id: "daytime", label: "Daytime", range: "8 AM to 4 PM", sampleTime: "12:00 PM" },
  { id: "evening", label: "Evening", range: "4 PM to 8 PM", sampleTime: "06:00 PM" },
  { id: "night", label: "Night", range: "8 PM to 4 AM", sampleTime: "10:30 PM" },
  { id: "unknown", label: "No idea at all", range: "We’ll use sunrise", sampleTime: "06:00 AM" },
] as const;

export const MOCK_CHART_RESULT = {
  nakshatra: "Rohini",
  pada: 2,
  headline: "Steady, warm, loves beauty",
  summary: "Rohini Moons feel safe through routine and small comforts.",
  moonSign: "Taurus",
  lagna: "Pisces",
  manglik: "No",
};

export const MOCK_QUICK_RESULT = {
  score: 26,
  total: 36,
  band: "A good match, strong in temperament",
  summary:
    "18 is the usual bar. You two share the same Gana and a friendly Bhakoot. Nadi is the one area tradition flags, and your charts cancel it.",
  cards: [
    {
      badge: "Tradition" as const,
      badgeVariant: "vedic" as const,
      title: "Where you click",
      body: "Gana and Bhakoot score full marks: a similar temperament, and Moon signs that make money and family talk easier.",
    },
    {
      badge: "Tradition" as const,
      badgeVariant: "vedic" as const,
      title: "Worth a talk",
      body: "Nadi scores 0 here. Many astrologers set it aside when Bhakoot is strong, as it is for you two.",
    },
    {
      badge: "Research-backed" as const,
      badgeVariant: "health" as const,
      title: "Scores aren’t destiny",
      body: "How couples repair after a disagreement predicts more than any match score. That part is yours to practise.",
    },
  ],
};

export const MOCK_INVITE_CODE = "MRA-7K2";

export interface OnboardingState {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  phone: string;
  setPhone: (phone: string) => void;
  consent: ConsentPreferences;
  setConsent: (next: ConsentPreferences) => void;
  userBirth: BirthDetails;
  setUserBirth: (next: BirthDetails) => void;
  lenses: LensSelection;
  setLenses: (next: LensSelection) => void;
  partnerMode: "add" | "solo";
  setPartnerMode: (mode: "add" | "solo") => void;
  partnerBirth: BirthDetails;
  setPartnerBirth: (next: BirthDetails) => void;
  partnerPermission: boolean;
  setPartnerPermission: (val: boolean) => void;
  partnerRemoved: boolean;
  setPartnerRemoved: (val: boolean) => void;
  quickYou: BirthDetails;
  setQuickYou: (next: BirthDetails) => void;
  quickThem: BirthDetails;
  setQuickThem: (next: BirthDetails) => void;
  quickLenses: LensSelection;
  setQuickLenses: (next: LensSelection) => void;
}

const DEFAULT_USER_BIRTH: BirthDetails = {
  name: "Meera",
  dob: "14 / 03 / 1997",
  time: "06:40 AM",
  approxTimeLabel: null,
  place: "Kochi, Kerala, India",
  placeSelected: true,
};

const DEFAULT_PARTNER_BIRTH: BirthDetails = {
  name: "Arjun",
  dob: "22 / 07 / 1995",
  time: "11:15 PM",
  approxTimeLabel: null,
  place: "Pune, Maharashtra, India",
  placeSelected: true,
};

const OnboardingContext = createContext<OnboardingState | null>(null);

/** Validate DD / MM / YYYY birth date string and return error + age check. */
export function validateBirthDate(dob: string): {
  valid: boolean;
  under18: boolean;
  error: string | null;
} {
  const trimmed = dob.trim();
  if (!trimmed) {
    return { valid: false, under18: false, error: "Enter your date of birth." };
  }
  const match = trimmed.match(/^(\d{1,2})\s*\/\s*(\d{1,2})\s*\/\s*(\d{4})$/);
  if (!match) {
    return {
      valid: false,
      under18: false,
      error: "Enter a full date, like 22 / 07 / 1995.",
    };
  }
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  if (month < 1 || month > 12) {
    return { valid: false, under18: false, error: "Check the month (1 to 12)." };
  }
  const daysInMonth = new Date(year, month, 0).getDate();
  if (day < 1 || day > daysInMonth) {
    const monthName = new Date(year, month - 1, 1).toLocaleString("en-IN", { month: "long" });
    return {
      valid: false,
      under18: false,
      error: `${monthName} had ${daysInMonth} days in ${year}.`,
    };
  }
  const today = new Date(2026, 11, 12);
  const birthDate = new Date(year, month - 1, day);
  let age = today.getFullYear() - birthDate.getFullYear();
  const mDiff = today.getMonth() - birthDate.getMonth();
  if (mDiff < 0 || (mDiff === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1;
  }
  if (age < 18) {
    return { valid: false, under18: true, error: null };
  }
  return { valid: true, under18: false, error: null };
}

/** Provider sharing mock onboarding state across W1 routes. */
export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<AppLanguage>("en");
  const [phone, setPhone] = useState("98765 43210");
  const [consent, setConsent] = useState<ConsentPreferences>({
    journal: true,
    shareWithPartner: true,
    usageStats: false,
  });
  const [userBirth, setUserBirth] = useState<BirthDetails>(DEFAULT_USER_BIRTH);
  const [lenses, setLenses] = useState<LensSelection>({
    vedic: true,
    western: false,
    health: true,
  });
  const [partnerMode, setPartnerMode] = useState<"add" | "solo">("add");
  const [partnerBirth, setPartnerBirth] = useState<BirthDetails>(DEFAULT_PARTNER_BIRTH);
  const [partnerPermission, setPartnerPermission] = useState(false);
  const [partnerRemoved, setPartnerRemoved] = useState(false);
  const [quickYou, setQuickYou] = useState<BirthDetails>(DEFAULT_USER_BIRTH);
  const [quickThem, setQuickThem] = useState<BirthDetails>({
    ...DEFAULT_PARTNER_BIRTH,
    time: "",
  });
  const [quickLenses, setQuickLenses] = useState<LensSelection>({
    vedic: true,
    western: true,
    health: false,
  });

  return (
    <OnboardingContext.Provider
      value={{
        language,
        setLanguage,
        phone,
        setPhone,
        consent,
        setConsent,
        userBirth,
        setUserBirth,
        lenses,
        setLenses,
        partnerMode,
        setPartnerMode,
        partnerBirth,
        setPartnerBirth,
        partnerPermission,
        setPartnerPermission,
        partnerRemoved,
        setPartnerRemoved,
        quickYou,
        setQuickYou,
        quickThem,
        setQuickThem,
        quickLenses,
        setQuickLenses,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding(): OnboardingState {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error("useOnboarding must be used inside OnboardingProvider");
  }
  return ctx;
}
