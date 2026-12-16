"use client";

import { Button } from "@repo/ui/button";
import { OrbitLogo } from "@repo/ui/orbit-logo";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { saveQuickMatch } from "../actions";
import { QUICK_SAVE_KEY } from "../result/result-view";

/** Lands here after signing in from the quick match save sheet, and stores the match. */
export default function QuickSavedPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const raw = sessionStorage.getItem(QUICK_SAVE_KEY);
    if (!raw) {
      router.replace("/today");
      return;
    }
    const pending = JSON.parse(raw);
    saveQuickMatch(pending.you, pending.them, Boolean(pending.okay))
      .then((res) => {
        if (!res.ok) {
          setError(res.error);
          return;
        }
        sessionStorage.removeItem(QUICK_SAVE_KEY);
        router.replace(res.next);
      })
      .catch(() => setError("We couldn’t save the match. Check your connection and try again."));
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
      <OrbitLogo size="md" />
      {error ? (
        <>
          <p role="alert" className="m-0 max-w-100 text-destructive">
            {error}
          </p>
          <Button asChild variant="outline">
            <Link href="/quick-match">Back to quick match</Link>
          </Button>
        </>
      ) : (
        <p className="m-0 text-muted-foreground" aria-live="polite">
          Saving your match…
        </p>
      )}
    </main>
  );
}
