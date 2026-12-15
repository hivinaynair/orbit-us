"use server";

import { dobToIso } from "@/lib/onboarding/format";
import { type PlaceHit, placeHits, timeNotes } from "@/lib/onboarding/place-lookup";

/** Birth-place search for the picker. Public: used before sign-in and by quick match. */
export async function searchBirthPlaces(query: string): Promise<PlaceHit[]> {
  if (typeof query !== "string" || query.length > 80) return [];
  return placeHits(query);
}

/** Notes such as "Bombay kept its own time until 1955" for this place and date of birth. */
export async function birthTimeHints(placeId: string, dob: string): Promise<string[]> {
  if (typeof placeId !== "string" || typeof dob !== "string") return [];
  const iso = dobToIso(dob);
  return iso ? timeNotes(placeId, iso) : [];
}
