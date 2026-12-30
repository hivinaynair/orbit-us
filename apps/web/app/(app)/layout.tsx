import { AppMain } from "@/components/app-shell/app-main";
import { AppTopBar } from "@/components/app-shell/app-top-bar";
import { requireAccount } from "@/lib/auth/session";
import { loadOrbit } from "@/lib/daily/load";
import { previewNow } from "@/lib/daily/preview";
import { OnboardingProvider } from "@/lib/mock-onboarding";
import { loadOnboarding } from "@/lib/onboarding/state";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const { user } = await requireAccount();
  const [saved, { orbit, me }] = await Promise.all([
    loadOnboarding(user.id),
    loadOrbit(user.id, previewNow()),
  ]);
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
        <AppTopBar streak={me?.hideStreaks ? null : orbit.streak} />
        <AppMain>{children}</AppMain>
      </div>
    </OnboardingProvider>
  );
}
