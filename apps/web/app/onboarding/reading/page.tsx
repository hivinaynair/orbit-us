import { redirect } from "next/navigation";
import { Suspense } from "react";
import { googleEnabled, phoneEnabled } from "@/lib/auth";
import { requireSession } from "@/lib/auth/session";
import { computeReading } from "@/lib/onboarding/reading";
import { loadBirthRow, loadOnboarding } from "@/lib/onboarding/state";
import { ReadingView } from "./reading-view";

/** Step 2: the first reading, computed from the saved birthday. Works before sign-in. */
export default async function ReadingPage() {
  const { user } = await requireSession();
  const row = await loadBirthRow(user.id);
  if (!row?.birthDate) redirect("/onboarding/birthday");
  const saved = await loadOnboarding(user.id);
  const reading = computeReading({
    firstName: row.firstName,
    birthDate: row.birthDate,
    birthTime: row.birthTime,
    birthTimeWindow: row.birthTimeWindow,
    birthPlaceId: row.birthPlaceId,
  });
  return (
    <Suspense>
      <ReadingView
        reading={reading}
        birth={saved.birth}
        isAnonymous={Boolean(user.isAnonymous)}
        googleEnabled={googleEnabled}
        phoneEnabled={phoneEnabled}
      />
    </Suspense>
  );
}
