"use client";

import { Button } from "@repo/ui/button";
import { ChevronLeft, User } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { AuthSplitShell } from "@/components/onboarding/auth-split-shell";
import { BirthFields } from "@/components/onboarding/birth-fields";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { type BirthDetails, useOnboarding, validateBirthDate } from "@/lib/mock-onboarding";

type BirthQueryState =
  | "empty"
  | "errors"
  | "filled"
  | "place-search"
  | "place-none"
  | "place-offline"
  | "time-unknown"
  | "under18";

function BirthContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { userBirth, setUserBirth } = useOnboarding();

  const stateParam = searchParams.get("state") as BirthQueryState | null;

  const [draft, setDraft] = useState<BirthDetails>(() => {
    if (stateParam === "empty") {
      return {
        name: "",
        dob: "",
        time: "",
        approxTimeLabel: null,
        place: "",
        placeSelected: false,
      };
    }
    if (stateParam === "errors") {
      return {
        name: "Meera",
        dob: "31 / 02 / 1997",
        time: "",
        approxTimeLabel: null,
        place: "Kochi",
        placeSelected: false,
      };
    }
    if (stateParam === "place-search") {
      return { ...userBirth, place: "Koch", placeSelected: false };
    }
    if (stateParam === "place-none") {
      return { ...userBirth, place: "Kochhhi", placeSelected: false };
    }
    if (stateParam === "place-offline") {
      return { ...userBirth, place: "Kochi", placeSelected: false };
    }
    return userBirth;
  });

  const [submitted, setSubmitted] = useState(stateParam === "errors");
  const [under18, setUnder18] = useState(stateParam === "under18");
  const [offlineResolved, setOfflineResolved] = useState(false);

  if (under18) {
    return (
      <AuthSplitShell>
        <span className="flex size-18 items-center justify-center rounded-full bg-chandra-tint text-foreground">
          <User className="size-8" aria-hidden="true" />
        </span>
        <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
          OrbitUs is for adults
        </h1>
        <p className="m-0 type-body-lg text-muted-foreground">
          You need to be 18 or older to use OrbitUs. We haven’t saved your details.
        </p>
        <Button asChild variant="outline" size="lg" className="w-fit">
          <Link href="/welcome">Back to start</Link>
        </Button>
      </AuthSplitShell>
    );
  }

  const dobValidation = validateBirthDate(draft.dob);
  const showErrors = submitted || stateParam === "errors";
  const dobError = showErrors ? dobValidation.error : null;
  const placeError =
    showErrors && !draft.placeSelected
      ? "Pick a place from the list so we get the right time zone."
      : null;

  const isFormComplete = draft.name.trim().length > 0 && dobValidation.valid && draft.placeSelected;

  const forcePlaceState =
    stateParam === "place-search"
      ? "search"
      : stateParam === "place-none"
        ? "none"
        : stateParam === "place-offline" && !offlineResolved
          ? "offline"
          : "normal";

  const hasWorriedPose =
    Boolean(dobError) ||
    Boolean(placeError) ||
    forcePlaceState === "none" ||
    forcePlaceState === "offline";

  function handleContinue() {
    setSubmitted(true);
    if (dobValidation.under18) {
      setUnder18(true);
      return;
    }
    if (!isFormComplete) return;
    setUserBirth(draft);
    router.push("/onboarding/lenses");
  }

  return (
    <OnboardingShell
      step={2}
      timeLabel="About a minute left"
      companion={{
        pose: hasWorriedPose ? "worried" : "reading",
        notes: [
          {
            title: "Why we ask",
            body: "Date and place give your Moon sign and nakshatra. Time gives your Lagna. Place sets the time zone, so pick it from the list.",
          },
          {
            title: "Private to you",
            body: "Your partner sees your chart only if you allow it in the first step.",
          },
        ],
      }}
    >
      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        When and where were you born?
      </h1>
      <p className="m-0 type-body-lg text-muted-foreground">
        Your Moon’s position depends on all three, so we ask carefully.
      </p>

      <BirthFields
        value={draft}
        onChange={(next) => {
          setDraft(next);
          if (submitted) {
            const check = validateBirthDate(next.dob);
            if (check.under18) setUnder18(true);
          }
        }}
        nameLabel="Your first name"
        namePlaceholder="Meera"
        timeHint="From your birth certificate if you have it."
        unknownTimeLinkLabel="I don’t know my birth time"
        dobError={dobError}
        placeError={placeError}
        forcePlaceState={forcePlaceState}
        initialDialogOpen={stateParam === "time-unknown"}
        onRetryOffline={() => setOfflineResolved(true)}
      />

      <div className="flex items-center gap-3 pt-2">
        <Link
          href="/onboarding/consent"
          className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground no-underline hover:text-foreground"
        >
          <ChevronLeft className="size-4 shrink-0" aria-hidden="true" />
          Back
        </Link>
        <span className="flex-1" />
        <Button
          size="lg"
          disabled={!isFormComplete && !dobValidation.under18}
          onClick={handleContinue}
        >
          Continue
        </Button>
      </div>
    </OnboardingShell>
  );
}

export default function BirthPage() {
  return (
    <Suspense>
      <BirthContent />
    </Suspense>
  );
}
