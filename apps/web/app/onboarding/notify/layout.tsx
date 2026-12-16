import { requireAccount } from "@/lib/auth/session";

/** Reminders come after the reading is saved to an account. */
export default async function NotifyLayout({ children }: LayoutProps<"/onboarding/notify">) {
  await requireAccount();
  return children;
}
