/**
 * Historical time-zone notes for birth times. The tz database (via Intl) already converts
 * Asia/Kolkata correctly for most dates, including war time; these notes cover what it does not
 * model, so the app can ask the user instead of silently picking one answer.
 *
 * Source: Wikipedia "Time in India" (fetched 14 Dec 2026): IST from 1 Jan 1906; Calcutta Time
 * (UTC+05:53:20) kept officially until 1948 and Bombay Time (UTC+04:51) until 1955; War Time
 * (+1 h) 1 Sep 1942 to 15 Oct 1945; Assam tea gardens keep "Chaibagan" time, IST+1, unofficially.
 * tzdata (Asia/Kolkata) also applies +06:30 from 1 Oct 1941 to 15 May 1942.
 */

export type TimeNoteKind =
  | "pre-ist-local-time"
  | "bombay-time"
  | "calcutta-time"
  | "war-time-dispute"
  | "tea-garden-time";

export interface TimeNote {
  kind: TimeNoteKind;
  /** Alternative UTC offset in minutes the record might have used, if any. */
  altOffsetMinutes?: number;
  en: string;
}

interface Where {
  lat: number;
  lon: number;
  countryCode: string;
  admin1?: string;
}

const km = (a: Where, lat: number, lon: number) => {
  const r = Math.PI / 180;
  const x = (lon - a.lon) * r * Math.cos(((lat + a.lat) / 2) * r);
  const y = (lat - a.lat) * r;
  return Math.sqrt(x * x + y * y) * 6371;
};

/** Notes for a birth on `date` (YYYY-MM-DD) at a place. Empty for most births. */
export function birthTimeNotes(place: Where, date: string): TimeNote[] {
  if (place.countryCode !== "IN") return [];
  const notes: TimeNote[] = [];
  if (date < "1906-01-01")
    notes.push({
      kind: "pre-ist-local-time",
      en: "Before 1906 most Indian records used local or railway (Madras) time, not IST. Check the time on the original record.",
    });
  if (date < "1955-01-01" && km(place, 18.975, 72.8258) < 60)
    notes.push({
      kind: "bombay-time",
      altOffsetMinutes: 4 * 60 + 51,
      en: "Bombay kept its own time (UTC+4:51, 39 minutes behind IST) until 1955. If the family record used Bombay time, choose it here.",
    });
  if (date < "1948-01-01" && km(place, 22.5726, 88.3639) < 60)
    notes.push({
      kind: "calcutta-time",
      altOffsetMinutes: 5 * 60 + 53 + 20 / 60,
      en: "Calcutta kept its own time (UTC+5:53, 23 minutes ahead of IST) until 1948. If the family record used Calcutta time, choose it here.",
    });
  if (date >= "1941-10-01" && date < "1942-09-01")
    notes.push({
      kind: "war-time-dispute",
      altOffsetMinutes: 330,
      en: "Sources disagree on whether war time (+1 hour) applied on this date. We use +6:30 (time zone database); some records use plain IST.",
    });
  if (place.admin1 === "03")
    notes.push({
      kind: "tea-garden-time",
      altOffsetMinutes: 390,
      en: "Some Assam tea gardens keep their own clock, one hour ahead of IST. Was the birth time written in garden time?",
    });
  return notes;
}
