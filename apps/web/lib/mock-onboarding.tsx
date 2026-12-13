"use client";

import { createContext, type ReactNode, useContext, useState } from "react";

export type AppLanguage = "en" | "hi" | "hinglish";

export {
  APPROX_TIME_OPTIONS,
  MOCK_PLACES,
  type PlaceOption,
  placeSubtitle,
  searchPlaces,
  validateBirthDate,
} from "./onboarding/places";

export interface BirthDetails {
  name: string;
  dob: string;
  time: string;
  approxTimeLabel: string | null;
  place: string;
  placeId: string | null;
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
  score: 25,
  total: 36,
  band: "A good match, strong in temperament",
  summary:
    "Higher than about 7 in 10 pairs; 18 is the usual bar. Bhakoot is the one area tradition flags, and many traditions cancel it for you two.",
  cards: [
    {
      badge: "Tradition" as const,
      badgeVariant: "vedic" as const,
      title: "Where you click",
      body: "Gana and Nadi score full marks: a similar temperament and, by tradition, good health together.",
    },
    {
      badge: "Tradition" as const,
      badgeVariant: "vedic" as const,
      title: "Worth a talk",
      body: "Bhakoot scores 0 here. Many astrologers set it aside when the Moon sign lords are friends, as yours are.",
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

export const EMPTY_BIRTH: BirthDetails = {
  name: "",
  dob: "",
  time: "",
  approxTimeLabel: null,
  place: "",
  placeId: null,
  placeSelected: false,
};

/** Sample people from the designs, used only by the ?state= design previews. */
export const SAMPLE_USER_BIRTH: BirthDetails = {
  name: "Meera",
  dob: "11 / 04 / 1997",
  time: "06:20 AM",
  approxTimeLabel: null,
  place: "Kochi, Kerala, India",
  placeId: "kochi-in",
  placeSelected: true,
};

export const SAMPLE_PARTNER_BIRTH: BirthDetails = {
  name: "Arjun",
  dob: "01 / 08 / 1995",
  time: "11:15 PM",
  approxTimeLabel: null,
  place: "Pune, Maharashtra, India",
  placeId: "pune",
  placeSelected: true,
};

const OnboardingContext = createContext<OnboardingState | null>(null);

/** Provider sharing mock onboarding state across W1 routes. */
export interface OnboardingInitial {
  language?: AppLanguage;
  consent?: ConsentPreferences;
  userBirth?: BirthDetails | null;
  lenses?: LensSelection;
  partnerBirth?: BirthDetails | null;
}

/**
 * Shares onboarding state across W1 routes. Signed-in layouts nest a second provider
 * with `initial` loaded from the database, so forms open with what was saved.
 */
export function OnboardingProvider({
  children,
  initial,
}: {
  children: ReactNode;
  initial?: OnboardingInitial;
}) {
  const [language, setLanguage] = useState<AppLanguage>(initial?.language ?? "en");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState<ConsentPreferences>(
    initial?.consent ?? { journal: true, shareWithPartner: true, usageStats: false },
  );
  const [userBirth, setUserBirth] = useState<BirthDetails>(initial?.userBirth ?? EMPTY_BIRTH);
  // Vedic and Relationship health are preselected (Vinay, 12 Dec).
  const [lenses, setLenses] = useState<LensSelection>(
    initial?.lenses ?? { vedic: true, western: false, health: true },
  );
  const [partnerMode, setPartnerMode] = useState<"add" | "solo">("add");
  const [partnerBirth, setPartnerBirth] = useState<BirthDetails>(
    initial?.partnerBirth ?? EMPTY_BIRTH,
  );
  const [partnerPermission, setPartnerPermission] = useState(Boolean(initial?.partnerBirth));
  const [partnerRemoved, setPartnerRemoved] = useState(false);
  const [quickYou, setQuickYou] = useState<BirthDetails>(EMPTY_BIRTH);
  const [quickThem, setQuickThem] = useState<BirthDetails>(EMPTY_BIRTH);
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
