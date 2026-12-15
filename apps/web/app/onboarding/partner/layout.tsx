import { requireAccount } from "@/lib/auth/session";

/** Partner steps come after the reading is saved to an account. */
export default async function PartnerLayout({ children }: LayoutProps<"/onboarding/partner">) {
  await requireAccount();
  return children;
}
