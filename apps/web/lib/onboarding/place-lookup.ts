import "server-only";
import { birthTimeNotes, fold, getPlace, type Place, searchPlaces } from "@repo/places";

export type { Place };

/** A saved birth place id (gn:… or a legacy onboarding id) to its full record. */
export function findPlace(id: string | null | undefined): Place | null {
  return id ? getPlace(id) : null;
}

/** What the place picker needs, kept small so the 2.5 MB list never reaches the browser. */
export interface PlaceHit {
  id: string;
  city: string;
  region: string;
  fullLabel: string;
  /** Set when the search matched an old name or Hindi spelling, e.g. "Bombay". */
  alsoCalled?: string;
}

export function placeHits(query: string, limit = 5): PlaceHit[] {
  if (query.trim().length < 2) return [];
  const q = fold(query);
  return searchPlaces(query, limit).map((p) => {
    const alias = fold(p.city).startsWith(q)
      ? undefined
      : p.aliases.find((a) => fold(a).startsWith(q));
    return { id: p.id, city: p.city, region: p.region, fullLabel: p.fullLabel, alsoCalled: alias };
  });
}

/** Historical time-zone caveats for a birth at this place and date, as plain sentences. */
export function timeNotes(placeId: string, isoDate: string): string[] {
  const place = findPlace(placeId);
  if (!place) return [];
  return birthTimeNotes(place, isoDate).map((n) =>
    n.en.replace(/\s*If the family record used [^.]*, choose it here\./, "").trim(),
  );
}
