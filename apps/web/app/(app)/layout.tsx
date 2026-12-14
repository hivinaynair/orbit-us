import { AppTopBar } from "@/components/app-shell/app-top-bar";
import { requireAccount } from "@/lib/auth/session";
import { OnboardingProvider } from "@/lib/mock-onboarding";
import { loadOnboarding } from "@/lib/onboarding/state";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const { user } = await requireAccount();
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
      <div className="min-h-screen bg-background text-foreground">
        <AppTopBar />
        <main className="mx-auto w-full max-w-310 px-6 pt-8 pb-16 lg:px-8">{children}</main>
      </div>
    </OnboardingProvider>
  );
}
