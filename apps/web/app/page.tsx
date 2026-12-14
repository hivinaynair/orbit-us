import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import { loadOnboarding, nextStepPath } from "@/lib/onboarding/state";

/** Reading first: new visitors start at their birthday; others continue where they left off. */
export default async function HomePage() {
  const session = await getSession();
  if (!session) redirect("/onboarding/birthday");
  redirect(nextStepPath(await loadOnboarding(session.user.id), Boolean(session.user.isAnonymous)));
}
