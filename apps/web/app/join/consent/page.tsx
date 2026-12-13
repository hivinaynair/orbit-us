"use client";

import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { CheckCircle2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthSplitShell } from "@/components/onboarding/auth-split-shell";

export default function PartnerConsentPage() {
  const router = useRouter();

  return (
    <AuthSplitShell
      heroTitle="Meera invited you"
      heroBody="Join to see your match together. You’ll add your own details, and you choose what to share."
      heroChips="lenses"
    >
      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        Join Meera
      </h1>

      <Card className="flex flex-col gap-2.5 p-5 shadow-none">
        <h2 className="m-0 font-sans text-base leading-6 font-semibold text-foreground">
          What you’ll share with Meera
        </h2>
        <div className="flex items-start gap-2.5 type-body text-foreground">
          <CheckCircle2 className="mt-0.5 size-4.5 shrink-0" aria-hidden="true" />
          <span>Your Moon sign, nakshatra and match scores</span>
        </div>
        <div className="flex items-start gap-2.5 type-body text-foreground">
          <CheckCircle2 className="mt-0.5 size-4.5 shrink-0" aria-hidden="true" />
          <span>Whether you finished today’s orbit</span>
        </div>
        <div className="flex items-start gap-2.5 type-body text-foreground">
          <Lock className="mt-0.5 size-4.5 shrink-0" aria-hidden="true" />
          <span>Never shared: your journal, Guru chats, birth time</span>
        </div>
      </Card>

      <Button size="lg" className="w-full" onClick={() => router.push("/join/claim")}>
        Join Meera
      </Button>

      <Button asChild variant="ghost" size="lg" className="w-full">
        <Link href="/welcome">Not now</Link>
      </Button>

      <p className="m-0 type-meta text-muted-foreground">
        For adults 18 and over. By continuing you agree to the{" "}
        <Link href="/welcome" className="text-primary underline underline-offset-3">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/welcome" className="text-primary underline underline-offset-3">
          Privacy notice
        </Link>
        . Your data is stored securely in Singapore and never sold.
      </p>
    </AuthSplitShell>
  );
}
