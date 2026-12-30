"use client";

import { Button } from "@repo/ui/button";
import { RefreshCw, TriangleAlert } from "lucide-react";

export default function TodayError({ retry }: { error: Error; retry: () => void }) {
  return (
    <div
      role="alert"
      className="flex min-h-85 flex-col items-start justify-center gap-3 rounded-[28px] border-[1.5px] border-dashed border-input px-6 lg:px-12"
    >
      <h1 className="m-0 flex items-center gap-2.5 font-sans type-label text-destructive">
        <TriangleAlert className="size-5.5" aria-hidden="true" />
        Today’s reading didn’t load
      </h1>
      <p className="m-0 max-w-130 type-body-lg text-muted-foreground">
        Your steps and stars are safe. Try again in a moment.
      </p>
      <Button variant="outline" size="sm" onClick={() => retry()}>
        <RefreshCw className="size-4.5" aria-hidden="true" />
        Try again
      </Button>
    </div>
  );
}
