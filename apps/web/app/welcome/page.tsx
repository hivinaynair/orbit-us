import { redirect } from "next/navigation";
import { Suspense } from "react";
import { googleEnabled, phoneEnabled } from "@/lib/auth";
import { getSession } from "@/lib/auth/session";
import { loadOnboarding, nextStepPath } from "@/lib/onboarding/state";
import { WelcomeForm } from "./welcome-form";

/** Sign in. Signed-in people go straight to their next step. */
export default async function WelcomePage() {
  const session = await getSession();
  // An anonymous reading still needs saving, so it stays on the sign-in form.
  if (session && !session.user.isAnonymous) {
    redirect(nextStepPath(await loadOnboarding(session.user.id)));
  }
  return (
    <Suspense>
      <WelcomeForm googleEnabled={googleEnabled} phoneEnabled={phoneEnabled} />
    </Suspense>
  );
}
