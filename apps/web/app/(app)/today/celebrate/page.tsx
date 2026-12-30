import { milestoneAt } from "@repo/daily";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CelebrateView } from "@/components/daily/celebrate-view";
import { requireAccount } from "@/lib/auth/session";
import { loadOrbit } from "@/lib/daily/load";
import { previewNow } from "@/lib/daily/preview";

export const metadata: Metadata = { title: "A new star · OrbitUs" };

export default async function CelebratePage() {
  const { user } = await requireAccount();
  const { orbit, link, them, me } = await loadOrbit(user.id, previewNow());
  const milestone = milestoneAt(orbit.stars);
  if (!orbit.todayCounts || (!link && !milestone)) redirect("/today");
  return (
    <CelebrateView
      stars={orbit.stars}
      milestone={milestone}
      partner={link ? them?.firstName?.trim() || "your partner" : null}
      hideStreaks={me?.hideStreaks ?? false}
    />
  );
}
