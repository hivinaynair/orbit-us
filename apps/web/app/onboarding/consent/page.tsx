"use client";

import { Badge } from "@repo/ui/badge";
import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { Switch } from "@repo/ui/switch";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { saveConsent } from "@/app/onboarding/actions";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { useOnboarding } from "@/lib/mock-onboarding";

export default function ConsentPage() {
  const router = useRouter();
  const { language, setLanguage, consent, setConsent } = useOnboarding();
  const isHindi = language === "hi";
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  async function handleAgree() {
    setSaving(true);
    setSaveError(null);
    const result = await saveConsent(consent);
    setSaving(false);
    if (!result.ok) {
      setSaveError(result.error);
      return;
    }
    router.push("/onboarding/birth");
  }

  return (
    <OnboardingShell
      step={1}
      timeLabel="About 2 minutes left"
      companion={{
        pose: "listening",
        notes: [
          {
            title: "Why we ask",
            body: "India’s DPDP Act says we must tell you what we collect and why, before we collect it. Each optional use has its own switch.",
          },
          {
            title: "Where it lives",
            body: "Stored in Singapore with encryption. Never sold, never used for ads.",
          },
        ],
      }}
    >
      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        {isHindi ? "आपका डेटा, आपकी पसंद" : "Your data, your call"}
      </h1>
      <p className="m-0 type-body-lg text-muted-foreground">
        {isHindi
          ? "यहाँ साफ़ लिखा है कि OrbitUs क्या उपयोग करता है और क्यों। जो चाहें बंद कर सकते हैं।"
          : "Here is exactly what OrbitUs uses and why. Switch off anything optional."}
      </p>

      <Card className="flex flex-col p-6 shadow-none">
        <div className="flex items-center gap-4 border-b border-border py-4">
          <div className="flex flex-1 flex-col gap-0.5">
            <span className="font-semibold text-foreground">
              Name, phone, birth date, time and place
            </span>
            <span className="text-sm leading-5 text-muted-foreground">
              To make your charts and daily readings.
            </span>
          </div>
          <Badge variant="outline" className="self-start">
            Needed
          </Badge>
        </div>

        <div className="flex items-center gap-4 border-b border-border py-4">
          <div className="flex flex-1 flex-col gap-0.5">
            <span className="font-semibold text-foreground">Journal entries and moods</span>
            <span className="text-sm leading-5 text-muted-foreground">
              To spot patterns and tailor Guru’s advice.
            </span>
          </div>
          <Switch
            checked={consent.journal}
            onCheckedChange={(checked) => setConsent({ ...consent, journal: checked })}
            aria-label="Journal entries and moods"
          />
        </div>

        <div className="flex items-center gap-4 border-b border-border py-4">
          <div className="flex flex-1 flex-col gap-0.5">
            <span className="font-semibold text-foreground">Share my chart with my partner</span>
            <span className="text-sm leading-5 text-muted-foreground">
              So your partner sees your match. Stop any time.
            </span>
          </div>
          <Switch
            checked={consent.shareWithPartner}
            onCheckedChange={(checked) => setConsent({ ...consent, shareWithPartner: checked })}
            aria-label="Share my chart with my partner"
          />
        </div>

        <div className="flex items-center gap-4 py-4">
          <div className="flex flex-1 flex-col gap-0.5">
            <span className="font-semibold text-foreground">Anonymous usage stats</span>
            <span className="text-sm leading-5 text-muted-foreground">
              To fix bugs and improve features. Never sold.
            </span>
          </div>
          <Switch
            checked={consent.usageStats}
            onCheckedChange={(checked) => setConsent({ ...consent, usageStats: checked })}
            aria-label="Anonymous usage stats"
          />
        </div>
      </Card>

      <p className="m-0 text-sm leading-5 text-muted-foreground">
        Withdraw any time in You › Privacy, as easily as you said yes. Questions or complaints:{" "}
        <Link href="/onboarding/consent" className="text-primary underline underline-offset-3">
          privacy@orbitus
        </Link>{" "}
        or the{" "}
        <Link href="/onboarding/consent" className="text-primary underline underline-offset-3">
          Data Protection Board
        </Link>
        .
      </p>

      {saveError ? (
        <span role="alert" className="type-meta text-destructive">
          {saveError}
        </span>
      ) : null}

      <div className="flex items-center gap-3 pt-2">
        <span className="flex-1" />
        <Button variant="ghost" size="sm" onClick={() => setLanguage(isHindi ? "en" : "hi")}>
          {isHindi ? "Read in English" : "Read in हिंदी"}
        </Button>
        <Button size="lg" disabled={saving} aria-busy={saving || undefined} onClick={handleAgree}>
          I agree and continue
        </Button>
      </div>
    </OnboardingShell>
  );
}
