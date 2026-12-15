import { getSession } from "@/lib/auth/session";
import { OnboardingProvider } from "@/lib/mock-onboarding";
import { loadOnboarding } from "@/lib/onboarding/state";

/**
 * Reading first: the birthday step works without a session (it creates an anonymous one).
 * Each later page checks what it needs; forms open with what was saved before.
 */
export default async function OnboardingLayout({ children }: LayoutProps<"/onboarding">) {
  const session = await getSession();
  if (!session) return <OnboardingProvider>{children}</OnboardingProvider>;
  const saved = await loadOnboarding(session.user.id);
  return (
    <OnboardingProvider
      initial={{
        language: saved.language,
        consent: saved.consent,
        userBirth: saved.birth,
        lenses: saved.lenses,
        partnerBirth: saved.partner,
      }}
    >
      {children}
    </OnboardingProvider>
  );
}
