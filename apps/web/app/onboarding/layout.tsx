import { requireSession } from "@/lib/auth/session";
import { OnboardingProvider } from "@/lib/mock-onboarding";
import { loadOnboarding } from "@/lib/onboarding/state";

/** Onboarding needs a signed-in person; forms open with what they saved before. */
export default async function OnboardingLayout({ children }: LayoutProps<"/onboarding">) {
  const { user } = await requireSession();
  const saved = await loadOnboarding(user.id);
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
