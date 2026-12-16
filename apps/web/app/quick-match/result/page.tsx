import { Suspense } from "react";
import { googleEnabled, phoneEnabled } from "@/lib/auth";
import { QuickResultView } from "./result-view";

export default function QuickResultPage() {
  return (
    <Suspense>
      <QuickResultView googleEnabled={googleEnabled} phoneEnabled={phoneEnabled} />
    </Suspense>
  );
}
