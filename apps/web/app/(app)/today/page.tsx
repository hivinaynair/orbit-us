import type { Metadata } from "next";
import { TodayView } from "@/components/daily/today-view";
import { requireAccount } from "@/lib/auth/session";
import { loadToday } from "@/lib/daily/load";
import { previewNow } from "@/lib/daily/preview";
import { STEP_ORDER, type StepId } from "@/lib/daily/types";

export const metadata: Metadata = { title: "Today · OrbitUs" };

const asStep = (v: unknown) => STEP_ORDER.find((s): s is StepId => s === v) ?? null;

export default async function TodayPage({ searchParams }: PageProps<"/today">) {
  const { user } = await requireAccount();
  const { step, done } = await searchParams;
  const data = await loadToday(user.id, undefined, previewNow());
  const open = asStep(step);
  return <TodayView data={data} openStep={open === "read" ? null : open} justDone={asStep(done)} />;
}
