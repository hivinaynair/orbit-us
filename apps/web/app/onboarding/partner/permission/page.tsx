"use client";

import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Checkbox } from "@repo/ui/checkbox";
import { cn } from "@repo/ui/lib/cn";
import { ChevronLeft, Lock, Trash2, User } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useId, useState } from "react";
import { finishOnboarding, saveGuestPartner } from "@/app/onboarding/actions";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { useOnboarding } from "@/lib/mock-onboarding";

function PartnerPermissionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { partnerBirth, partnerPermission, setPartnerPermission, setPartnerRemoved } =
    useOnboarding();

  const stateParam = searchParams.get("state");
  const [checked, setChecked] = useState(() => {
    if (stateParam === "empty") return false;
    if (stateParam === "checked") return true;
    return partnerPermission;
  });

  const partnerName = partnerBirth.name.trim() || "your partner";
  const checkboxId = useId();
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  async function handleContinue() {
    if (!checked) return;
    setSaving(true);
    setSaveError(null);
    const result = await saveGuestPartner({
      name: partnerBirth.name,
      dob: partnerBirth.dob,
      time: partnerBirth.time,
      approxTimeLabel: partnerBirth.approxTimeLabel,
      placeId: partnerBirth.placeId,
      permissionConfirmed: true,
    });
    if (result.ok) await finishOnboarding();
    setSaving(false);
    if (!result.ok) {
      setSaveError(result.error);
      return;
    }
    setPartnerPermission(true);
    setPartnerRemoved(false);
    router.push("/partner/added");
  }

  return (
    <OnboardingShell
      step={3}
      timeLabel="Last step"
      companion={{
        pose: "cuddle",
        notes: [
          {
            title: "What their details power",
            body: "Your match, the daily suite and Guru’s match facts. Never a journal, quiz or traits.",
          },
          {
            title: "They stay in control",
            body: "If they join, they can claim the profile, fix the details or have it removed.",
          },
        ],
      }}
    >
      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        Do you have {partnerName}’s okay?
      </h1>
      <p className="m-0 type-body-lg text-muted-foreground">
        Birth details are personal. We only use {partnerName}’s to make your match.
      </p>

      <Card className="flex flex-col gap-3 p-5 shadow-none">
        <div className="flex items-start gap-3 type-body text-foreground">
          <Lock className="mt-0.5 size-4.5 shrink-0" aria-hidden="true" />
          <span>Only you see {partnerName}’s chart and the match</span>
        </div>
        <div className="flex items-start gap-3 type-body text-foreground">
          <User className="mt-0.5 size-4.5 shrink-0" aria-hidden="true" />
          <span>{partnerName} can claim the profile, fix it or delete it</span>
        </div>
        <div className="flex items-start gap-3 type-body text-foreground">
          <Trash2 className="mt-0.5 size-4.5 shrink-0" aria-hidden="true" />
          <span>Removed for good when you remove {partnerName}</span>
        </div>
      </Card>

      <label
        htmlFor={checkboxId}
        className={cn(
          "pressable flex cursor-pointer items-center gap-3 rounded-md bg-card px-4.5 py-4 text-left text-base text-foreground",
          checked ? "border-2 border-primary" : "border border-input",
        )}
      >
        <Checkbox
          id={checkboxId}
          checked={checked}
          onCheckedChange={(val) => setChecked(Boolean(val))}
          aria-required="true"
        />
        <span>I have {partnerName}’s permission to add their birth details</span>
      </label>

      {saveError ? (
        <span role="alert" className="type-meta text-destructive">
          {saveError}
        </span>
      ) : null}

      <div className="flex items-center gap-3 pt-2">
        <Link
          href="/onboarding/partner/details"
          className="inline-flex items-center gap-1.5 font-semibold text-muted-foreground no-underline hover:text-foreground"
        >
          <ChevronLeft className="size-4 shrink-0" aria-hidden="true" />
          Back
        </Link>
        <span className="flex-1" />
        <Button
          size="lg"
          disabled={!checked || saving}
          aria-busy={saving || undefined}
          onClick={handleContinue}
        >
          Make our match
        </Button>
      </div>
    </OnboardingShell>
  );
}

export default function PartnerPermissionPage() {
  return (
    <Suspense>
      <PartnerPermissionContent />
    </Suspense>
  );
}
