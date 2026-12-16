"use client";

import { Button } from "@repo/ui/button";
import { Lock, User } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { rejectUnder18, saveBirthday } from "@/app/onboarding/actions";
import { AuthSplitShell } from "@/components/onboarding/auth-split-shell";
import { BirthFields } from "@/components/onboarding/birth-fields";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { authClient } from "@/lib/auth/client";
import { LANGUAGE_SWITCH_ENABLED } from "@/lib/features";
import {
  type BirthDetails,
  EMPTY_BIRTH,
  SAMPLE_USER_BIRTH,
  useOnboarding,
  validateBirthDate,
} from "@/lib/mock-onboarding";
import { dobComplete } from "@/lib/onboarding/format";

export function BirthdayForm({ hasSession }: { hasSession: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { userBirth, setUserBirth, setLanguage } = useOnboarding();
  const preview = searchParams.get("state");

  const [draft, setDraft] = useState<BirthDetails>(() => {
    // ?state= opens a design preview with the sample person from the canvas.
    if (preview === "filled")
      return { ...SAMPLE_USER_BIRTH, time: "", place: "", placeId: null, placeSelected: false };
    if (preview === "more") return SAMPLE_USER_BIRTH;
    if (preview === "empty") return EMPTY_BIRTH;
    return userBirth;
  });
  const [submitted, setSubmitted] = useState(false);
  const [dobTouched, setDobTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [under18, setUnder18] = useState(preview === "under18");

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
        <Button asChild variant="outline" size="lg" className="w-full">
          <Link href="/onboarding/birthday?state=empty">Back to start</Link>
        </Button>
      </AuthSplitShell>
    );
  }

  const dob = validateBirthDate(draft.dob);
  const placeTypedNotPicked = draft.place.trim().length > 0 && !draft.placeSelected;
  // Show date problems as soon as the date is complete or the field is left, not only on submit.
  const showDobError =
    submitted || (draft.dob.trim().length > 0 && (dobTouched || dobComplete(draft.dob)));
  const dobError = showDobError ? dob.error : null;
  const placeError = placeTypedNotPicked
    ? "Pick a place from the list, or clear it to skip."
    : null;
  const ready = draft.name.trim().length > 0 && (dob.valid || dob.under18) && !placeTypedNotPicked;

  async function handleAgree() {
    setSubmitted(true);
    setError(null);
    if (dob.under18) {
      // Nothing saved yet unless they were already signed in.
      if (hasSession) await rejectUnder18();
      setUnder18(true);
      return;
    }
    if (!ready) return;
    setSaving(true);
    if (!hasSession) {
      const { error: anonError } = await authClient.signIn.anonymous();
      if (anonError) {
        setSaving(false);
        setError("We couldn’t start your reading. Check your connection and try again.");
        return;
      }
    }
    const result = await saveBirthday({
      name: draft.name,
      dob: draft.dob,
      time: draft.time,
      approxTimeLabel: draft.approxTimeLabel,
      placeId: draft.placeSelected ? draft.placeId : null,
    });
    if (!result.ok) {
      setSaving(false);
      if (result.error === "under18") {
        await rejectUnder18();
        setUnder18(true);
        return;
      }
      setError(result.error);
      return;
    }
    setUserBirth(draft);
    router.push("/onboarding/reading");
  }

  return (
    <OnboardingShell
      step={1}
      timeLabel="Under a minute left"
      companion={{
        pose: dobError || (submitted && placeError) ? "worried" : "reading",
        notes: [
          {
            title: "Why just your birthday?",
            body: "Your date alone gives your Moon sign and a first reading. Time and place sharpen it to your exact nakshatra and Lagna, whenever you have them.",
          },
          {
            title: "Private to you",
            body: "Nothing is shared with a partner unless you turn it on.",
          },
        ],
      }}
    >
      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        When’s your birthday?
      </h1>
      <p className="m-0 type-body-lg text-muted-foreground">
        That’s all we need for your first reading.
      </p>

      <BirthFields
        variant="birthday"
        value={draft}
        onChange={setDraft}
        nameLabel="Your first name"
        namePlaceholder="Meera"
        timeHint="From your birth certificate."
        unknownTimeLinkLabel="I only know roughly"
        dobError={dobError}
        placeError={placeError}
        onDobBlur={() => setDobTouched(true)}
      />

      <section
        aria-labelledby="consent-title"
        className="flex flex-col gap-1.5 rounded-md bg-muted p-4 text-sm text-foreground"
      >
        <h2
          id="consent-title"
          className="m-0 flex items-center gap-2 font-sans text-sm font-semibold"
        >
          <Lock className="size-4 shrink-0" aria-hidden="true" />
          Your data, your call
        </h2>
        <p className="m-0 leading-5 text-muted-foreground">
          We use your name and birth details only to make your readings. Journal, partner sharing
          and usage stats stay off until you turn them on. Withdraw any time in You › Privacy.{" "}
          <Link
            href="/privacy#what-we-keep"
            className="font-semibold whitespace-nowrap text-primary underline underline-offset-3"
          >
            What we keep
          </Link>
          {LANGUAGE_SWITCH_ENABLED ? (
            <>
              {" "}
              ·{" "}
              <button
                type="button"
                lang="hi"
                onClick={() => setLanguage("hi")}
                className="cursor-pointer border-0 bg-transparent p-0 font-semibold text-primary underline underline-offset-3"
              >
                हिंदी में पढ़ें
              </button>
            </>
          ) : null}
        </p>
      </section>

      {error ? (
        <span role="alert" className="type-meta text-destructive">
          {error}
        </span>
      ) : null}

      <div className="flex items-center gap-3 pt-2">
        <Link
          href="/welcome"
          className="inline-flex min-h-11 items-center text-sm font-semibold text-muted-foreground no-underline hover:text-foreground"
        >
          Already have an account? Sign in
        </Link>
        <span className="flex-1" />
        <Button
          size="lg"
          disabled={!ready || saving}
          aria-busy={saving || undefined}
          onClick={handleAgree}
        >
          Agree and see my reading
        </Button>
      </div>
    </OnboardingShell>
  );
}
