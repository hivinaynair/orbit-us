/**
 * Birth-place search for OrbitUs, server side only (the data is ~2.5 MB; never import this from
 * a client component). Data: GeoNames (CC BY 4.0) — every Indian town with 500+ people (7,094,
 * with old names and Indic-script spellings) and every town abroad with 15,000+ people (30,245).
 */
import india from "../data/india.json";
import world from "../data/world.json";
import { fold, skeleton } from "./translit";

export * from "./history";
export { fold, romanise, skeleton } from "./translit";

export interface Place {
  /** Stable id stored on profiles: "gn:<GeoNames id>". */
  id: string;
  geonameId: number;
  city: string;
  /** "Kerala, India · IST" style label used under the city name. */
  region: string;
  fullLabel: string;
  country: string;
  countryCode: string;
  /** India only: GeoNames admin1 code and state name. */
  admin1?: string;
  state?: string;
  stateHi?: string;
  timezone: string;
  lat: number;
  lon: number;
  population: number;
  aliases: string[];
}

type InRow = [number, string, string, number, number, number, string[]];
type WorldRow = [number, string, string, number, number, number, string];

const STATES = india.states as Record<string, { en: string; hi: string }>;
const COUNTRIES = world.countries as Record<string, string>;

function fromIndia(r: InRow): Place {
  const [geonameId, city, admin1, lat, lon, population, aliases] = r;
  const st = STATES[admin1];
  return {
    id: `gn:${geonameId}`,
    geonameId,
    city,
    region: `${st?.en ?? ""}, India · IST`,
    fullLabel: `${city}, ${st?.en ?? ""}, India`,
    country: "India",
    countryCode: "IN",
    admin1,
    state: st?.en,
    stateHi: st?.hi,
    timezone: "Asia/Kolkata",
    lat,
    lon,
    population,
    aliases,
  };
}

function fromWorld(r: WorldRow): Place {
  const [geonameId, city, cc, lat, lon, population, timezone] = r;
  const country = COUNTRIES[cc] ?? cc;
  return {
    id: `gn:${geonameId}`,
    geonameId,
    city,
    region: `${country} · ${timezone}`,
    fullLabel: `${city}, ${country}`,
    country,
    countryCode: cc,
    timezone,
    lat,
    lon,
    population,
    aliases: [],
  };
}

interface Entry {
  place: Place;
  names: string[]; // folded city + aliases
  skels: string[];
}

let INDEX: Entry[] | null = null;
let BY_ID: Map<number, Place> | null = null;

function index(): Entry[] {
  if (INDEX) return INDEX;
  const places = [
    ...(india.rows as InRow[]).map(fromIndia),
    ...(world.rows as WorldRow[]).map(fromWorld),
  ];
  BY_ID = new Map(places.map((p) => [p.geonameId, p]));
  INDEX = places.map((place) => {
    const all = [place.city, ...place.aliases];
    return {
      place,
      names: [...new Set(all.map(fold))],
      skels: [...new Set(all.map(skeleton).filter((s) => s.length >= 2))],
    };
  });
  return INDEX;
}

/** Ids the onboarding mock used before real places existed (profile.birth_place_id). */
export const LEGACY_IDS: Record<string, number> = {
  "kochi-in": 1273874,
  "kochi-jp": 1859146,
  pune: 1259229,
  mumbai: 1275339,
  bengaluru: 1277333,
  delhi: 1261481,
  hyderabad: 1269843,
  chennai: 1264527,
};

export function getPlace(id: string): Place | null {
  index();
  const legacy = LEGACY_IDS[id];
  const n = legacy ?? (id.startsWith("gn:") ? Number(id.slice(3)) : Number.NaN);
  return BY_ID?.get(n) ?? null;
}

export interface SearchOptions {
  limit?: number;
  /** Only Indian places (default false: India ranks first, abroad still shows). */
  indiaOnly?: boolean;
}

/**
 * Ranked search. Tiers: exact name or alias > name or alias prefix > word prefix > phonetic
 * skeleton prefix. Within a tier, population dominates (a 3-million city's old name beats a
 * 1,000-person village that still carries it), India gets a boost, exact city name a small one.
 */
export function searchPlaces(query: string, opts: SearchOptions | number = {}): Place[] {
  const o = typeof opts === "number" ? { limit: opts } : opts;
  const limit = o.limit ?? 8;
  const q = fold(query);
  if (q.length < 2) return [];
  const qs = skeleton(query);
  const scored: [number, Place][] = [];
  for (const e of index()) {
    if (o.indiaOnly && e.place.countryCode !== "IN") continue;
    const [city = ""] = e.names;
    let tier = 0;
    if (e.names.includes(q)) tier = 4;
    else if (e.names.some((n) => n.startsWith(q))) tier = 3;
    else if (e.names.some((n) => n.split(" ").some((w) => w.startsWith(q)))) tier = 2;
    else if (qs.length >= 3 && e.skels.some((s) => s.startsWith(qs))) tier = 1;
    if (tier === 0) continue;
    const score =
      tier * 100 +
      (city === q ? 5 : 0) +
      (e.place.countryCode === "IN" ? 20 : 0) +
      10 * Math.log10(e.place.population + 1);
    scored.push([score, e.place]);
  }
  return scored
    .sort((a, b) => b[0] - a[0])
    .slice(0, limit)
    .map(([, p]) => p);
}

export const PLACES_ATTRIBUTION = "Place data © GeoNames (geonames.org), licensed under CC BY 4.0.";
