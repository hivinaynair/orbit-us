import { redirect } from "next/navigation";
import { Suspense } from "react";
import { googleEnabled, phoneEnabled } from "@/lib/auth";
import { getSession } from "@/lib/auth/session";
import { loadOnboarding, nextStepPath } from "@/lib/onboarding/state";
import { WelcomeForm } from "./welcome-form";

/** Only our own pages, so a crafted link can't send people elsewhere after sign-in. */
function safeNext(raw: string | string[] | undefined): string | null {
  const next = typeof raw === "string" ? raw : null;
  if (!next) return null;
  return /^\/(join\/claim|quick-match\/saved)(\?[\w=%&.-]*)?$/.test(next) ? next : null;
}

/** Sign in. Signed-in people go straight to their next step. */
export default async function WelcomePage({ searchParams }: PageProps<"/welcome">) {
  const next = safeNext((await searchParams).next);
  const session = await getSession();
  // An anonymous reading still needs saving, so it stays on the sign-in form.
  if (session && !session.user.isAnonymous) {
    redirect(next ?? nextStepPath(await loadOnboarding(session.user.id)));
  }
  return (
    <Suspense>
      <WelcomeForm
        googleEnabled={googleEnabled}
        phoneEnabled={phoneEnabled}
        returnTo={next ?? "/welcome"}
      />
    </Suspense>
  );
}
