"use client";

import { Button } from "@repo/ui/button";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { BirthFields } from "@/components/onboarding/birth-fields";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { type BirthDetails, useOnboarding, validateBirthDate } from "@/lib/mock-onboarding";

function PartnerDetailsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { partnerBirth, setPartnerBirth } = useOnboarding();

  const isErrorPreview = searchParams.get("state") === "errors";

  const [draft, setDraft] = useState<BirthDetails>(() => {
    if (isErrorPreview) {
      return {
        name: "Arjun",
        dob: "01 / 08",
        time: "",
        approxTimeLabel: null,
        place: "Pun",
        placeId: null,
        placeSelected: false,
      };
    }
    return partnerBirth;
  });
  const [submitted, setSubmitted] = useState(isErrorPreview);

  const dobValidation = validateBirthDate(draft.dob);
  const showErrors = submitted || isErrorPreview;
  const dobError = dobValidation.under18
    ? "They need to be 18 or older to be added."
    : showErrors
      ? dobValidation.error
      : null;
  const placeError = showErrors && !draft.placeSelected ? "Pick a place from the list." : null;

  const isFormComplete = draft.name.trim().length > 0 && dobValidation.valid && draft.placeSelected;

  function handleContinue() {
    setSubmitted(true);
    if (!isFormComplete) return;
    setPartnerBirth(draft);
    router.push("/onboarding/partner/permission");
  }

  return (
    <OnboardingShell
      step={4}
      timeLabel="Last step"
      companion={{
        pose: dobError || placeError ? "worried" : "cuddle",
        notes: [
          {
            title: "Used only for your match",
            body: "Their details power your match, daily suite and Guru’s match facts. Never journal, quiz or personality traits.",
          },
          {
            title: "They stay in control",
            body: "If they join later, they can claim, fix or remove these details.",
          },
        ],
      }}
    >
      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        Their birth details
      </h1>
      <p className="m-0 type-body-lg text-muted-foreground">
        Just four things. No phone, email or photo.
      </p>

      <BirthFields
        value={draft}
        onChange={setDraft}
        nameLabel="A nickname for them"
        namePlaceholder="Arjun"
        timeHint="Ask them or their family."
        unknownTimeLinkLabel="They don’t know their birth time"
        placeLabel="City of birth"
        placePlaceholder="Town or city"
        timePlaceholder="e.g. 11:15 PM"
        dobError={dobError}
        placeError={placeError}
      />

      <div className="flex items-center gap-3 pt-2">
        <Link
          href="/onboarding/partner"
          className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground no-underline hover:text-foreground"
        >
          <ChevronLeft className="size-4 shrink-0" aria-hidden="true" />
          Back
        </Link>
        <span className="flex-1" />
        <Button size="lg" disabled={!isFormComplete} onClick={handleContinue}>
          Continue
        </Button>
      </div>
    </OnboardingShell>
  );
}

export default function PartnerDetailsPage() {
  return (
    <Suspense>
      <PartnerDetailsContent />
    </Suspense>
  );
}
