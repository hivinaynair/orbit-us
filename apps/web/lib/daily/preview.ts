import "server-only";

/** Local testing only: DAILY_NOW=2026-12-31T19:50:00Z shows the daily pages at that moment. */
export function previewNow(): number | undefined {
  const at = process.env.NODE_ENV === "production" ? undefined : process.env.DAILY_NOW;
  return at ? Date.parse(at) : undefined;
}
