# @repo/places

Birth-place search, server side only (about 2.5 MB of data). Use it from route handlers or
server actions, never from a client component.

```ts
import { getPlace, searchPlaces, birthTimeNotes } from "@repo/places";

searchPlaces("Bombay");        // Mumbai first
searchPlaces("जयपुर", 5);       // Jaipur
getPlace("gn:1275339");        // Mumbai; legacy onboarding ids like "pune" also work
birthTimeNotes(place, "1950-03-01"); // e.g. Bombay Time note before 1955
```

- **Data:** GeoNames (CC BY 4.0). Every Indian town with 500+ people (7,094), with old names
  and Indic-script spellings, and every town abroad with 15,000+ people (30,245). Show
  `PLACES_ATTRIBUTION` somewhere in the app (About or the place picker footer).
- **Ids:** `gn:<GeoNames id>` is stable; store it on the profile. `LEGACY_IDS` maps the
  onboarding mock ids. The mock's Kochadai and Kocharampatti are villages under 500 people and
  are not in the data.
- **Rebuild:** `python3 -I scripts/build.py <dir>` where the dir holds `geonamescache/data/`
  from the geonamescache 3.0.2 wheel (`pip download geonamescache --no-deps`, then unzip).
- **Time zones:** India is always Asia/Kolkata; abroad uses the GeoNames IANA zone. Use
  `localToUtc` from `@repo/astro`, which follows tzdata history (e.g. +06:30 war time).
  `birthTimeNotes` flags what tzdata does not model (Bombay and Calcutta time, the 1941-42 war
  time disagreement, Assam tea-garden time) so the app can ask.
