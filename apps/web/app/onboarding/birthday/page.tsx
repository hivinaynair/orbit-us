import { Suspense } from "react";
import { getSession } from "@/lib/auth/session";
import { BirthdayForm } from "./birthday-form";

/** Step 1, no account needed: name, date of birth, optional time and place, and consent. */
export default async function BirthdayPage() {
  const session = await getSession();
  return (
    <Suspense>
      <BirthdayForm hasSession={Boolean(session)} />
    </Suspense>
  );
}
