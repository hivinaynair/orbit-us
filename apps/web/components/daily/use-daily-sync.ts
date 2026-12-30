"use client";

import { canonicalZone } from "@repo/daily/zones";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { saveTimezone } from "@/app/(app)/today/actions";

/**
 * Keeps an open tab honest: tells the server which time zone the day ends in, and reloads
 * when the person comes back, so a partner's check-in or a new day shows up.
 */
export function useDailySync(savedTimezone: string | null) {
  const router = useRouter();
  useEffect(() => {
    const tz = canonicalZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    if (tz && tz !== savedTimezone) saveTimezone(tz).catch(() => undefined);
  }, [savedTimezone]);

  useEffect(() => {
    let last = Date.now();
    const onVisible = () => {
      if (document.visibilityState !== "visible" || Date.now() - last < 30_000) return;
      last = Date.now();
      router.refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [router]);
}

export function useOffline() {
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  return offline;
}
