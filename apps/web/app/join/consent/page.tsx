import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";
import { CheckCircle2, Lock } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthSplitShell } from "@/components/onboarding/auth-split-shell";
import { getSession } from "@/lib/auth/session";
import { checkInvite } from "@/lib/invites";

export default async function PartnerConsentPage({ searchParams }: PageProps<"/join/consent">) {
  const raw = (await searchParams).code;
  const code = typeof raw === "string" ? raw : "";
  const session = await getSession();
  const me = session && !session.user.isAnonymous ? session.user.id : null;
  const res = await checkInvite(code, me);
  if (res.status !== "ok") redirect(`/join${code ? `?code=${encodeURIComponent(code)}` : ""}`);

  const name = res.inviterName;
  const claim = `/join/claim?code=${encodeURIComponent(res.code)}`;
  const joinHref = me ? claim : `/welcome?next=${encodeURIComponent(claim)}`;

  return (
    <AuthSplitShell
      heroTitle={`${name} invited you`}
      heroBody="Join to see your match together. You’ll add your own details, and you choose what to share."
      heroChips="lenses"
    >
      <h1 className="m-0 font-display text-4xl leading-11 font-semibold tracking-tight text-foreground">
        Join {name}
      </h1>

      <Card className="flex flex-col gap-2.5 p-5 shadow-none">
        <h2 className="m-0 font-sans text-base leading-6 font-semibold text-foreground">
          What you’ll share with {name}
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

      <Button asChild size="lg" className="w-full">
        <Link href={joinHref}>Join {name}</Link>
      </Button>

      <Button asChild variant="ghost" size="lg" className="w-full">
        <Link href="/welcome">Not now</Link>
      </Button>

      <p className="m-0 type-meta text-muted-foreground">
        For adults 18 and over. By continuing you agree to the{" "}
        <Link href="/terms" className="text-primary underline underline-offset-3">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/privacy" className="text-primary underline underline-offset-3">
          Privacy notice
        </Link>
        .
      </p>
    </AuthSplitShell>
  );
}
