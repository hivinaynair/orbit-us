import type { DailyLens } from "@repo/daily";
import type { Metadata } from "next";
import { ReadingView } from "@/components/daily/reading-view";
import { requireAccount } from "@/lib/auth/session";
import { leadLens, loadOrbit, loadToday } from "@/lib/daily/load";
import { previewNow } from "@/lib/daily/preview";

export const metadata: Metadata = { title: "Today’s reading · OrbitUs" };

const LENSES: readonly DailyLens[] = ["vedic", "western", "health"];

export default async function ReadingPage({ searchParams }: PageProps<"/today/reading">) {
  const { user } = await requireAccount();
  const { lens } = await searchParams;
  const { me } = await loadOrbit(user.id, previewNow());
  // Someone who chose Relationship health only never sees astrology, whatever the address says.
  const astrology = !me || me.lenses.vedic || me.lenses.western;
  const picked = astrology ? LENSES.find((l) => l === lens) : undefined;
  const data = await loadToday(user.id, picked, previewNow());
  return (
    <ReadingView
      data={data}
      canChangeLens={astrology}
      leadLens={me ? leadLens(me.lenses) : "vedic"}
    />
  );
}
