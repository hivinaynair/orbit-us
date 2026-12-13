/** Places, birth-time windows and birth-date checks shared by client and server. */

export interface PlaceOption {
  id: string;
  city: string;
  region: string;
  fullLabel: string;
  /** IANA time zone, used by the chart engine. */
  timezone: string;
  /** Old names and Hindi spellings people search by. */
  aliases?: string[];
}

export const MOCK_PLACES: PlaceOption[] = [
  {
    id: "kochi-in",
    city: "Kochi",
    region: "Kerala, India · IST",
    timezone: "Asia/Kolkata",
    fullLabel: "Kochi, Kerala, India",
    aliases: ["Cochin", "कोच्चि"],
  },
  {
    id: "kochi-jp",
    city: "Kochi",
    region: "Kōchi Prefecture, Japan · JST",
    timezone: "Asia/Tokyo",
    fullLabel: "Kōchi, Japan",
  },
  {
    id: "kochadai",
    city: "Kochadai",
    region: "Madurai, Tamil Nadu · IST",
    timezone: "Asia/Kolkata",
    fullLabel: "Kochadai, Tamil Nadu, India",
  },
  {
    id: "kocharampatti",
    city: "Kocharampatti",
    region: "Tamil Nadu · IST",
    timezone: "Asia/Kolkata",
    fullLabel: "Kocharampatti, Tamil Nadu, India",
  },
  {
    id: "pune",
    city: "Pune",
    region: "Maharashtra, India · IST",
    timezone: "Asia/Kolkata",
    fullLabel: "Pune, Maharashtra, India",
    aliases: ["Poona", "पुणे"],
  },
  {
    id: "mumbai",
    city: "Mumbai",
    region: "Maharashtra, India · IST",
    timezone: "Asia/Kolkata",
    fullLabel: "Mumbai, Maharashtra, India",
    aliases: ["Bombay", "मुंबई"],
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    region: "Karnataka, India · IST",
    timezone: "Asia/Kolkata",
    fullLabel: "Bengaluru, Karnataka, India",
    aliases: ["Bangalore", "बेंगलुरु"],
  },
  {
    id: "delhi",
    city: "New Delhi",
    region: "Delhi, India · IST",
    timezone: "Asia/Kolkata",
    fullLabel: "New Delhi, Delhi, India",
    aliases: ["Delhi", "दिल्ली"],
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    region: "Telangana, India · IST",
    timezone: "Asia/Kolkata",
    fullLabel: "Hyderabad, Telangana, India",
    aliases: ["हैदराबाद"],
  },
  {
    id: "chennai",
    city: "Chennai",
    region: "Tamil Nadu, India · IST",
    timezone: "Asia/Kolkata",
    fullLabel: "Chennai, Tamil Nadu, India",
    aliases: ["Madras", "चेन्नई"],
  },
];

/** Lowercase, strip accents, so "Kōchi" matches "kochi". */
function normalisePlace(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/** Match city, full label, old names and Hindi spellings. */
export function searchPlaces(query: string): PlaceOption[] {
  const q = normalisePlace(query);
  if (!q) return MOCK_PLACES.slice(0, 4);
  return MOCK_PLACES.filter((place) =>
    [place.city, place.fullLabel, ...(place.aliases ?? [])].some((name) =>
      normalisePlace(name).includes(q),
    ),
  );
}

/** "Also called Cochin" when the person searched by an old or Hindi name, or the place has one. */
export function placeSubtitle(place: PlaceOption): string {
  const oldName = place.aliases?.find((alias) => /^[A-Za-z]/.test(alias));
  return oldName && oldName !== place.city.replace(/^New /, "")
    ? `Also called ${oldName} · ${place.region}`
    : place.region;
}

export const APPROX_TIME_OPTIONS = [
  {
    id: "early-morning",
    label: "Early morning",
    range: "4 AM to 8 AM",
    start: "04:00",
    end: "08:00",
  },
  { id: "morning", label: "Morning", range: "8 AM to 12 PM", start: "08:00", end: "12:00" },
  { id: "afternoon", label: "Afternoon", range: "12 PM to 4 PM", start: "12:00", end: "16:00" },
  { id: "evening", label: "Evening", range: "4 PM to 8 PM", start: "16:00", end: "20:00" },
  { id: "night", label: "Night", range: "8 PM to 12 AM", start: "20:00", end: "24:00" },
  { id: "late-night", label: "Late night", range: "12 AM to 4 AM", start: "00:00", end: "04:00" },
  {
    id: "unknown",
    label: "No idea at all",
    range: "We check the whole day",
    start: "00:00",
    end: "24:00",
  },
] as const;

/** Validate DD / MM / YYYY birth date string and return error + age check. */
export function validateBirthDate(dob: string): {
  valid: boolean;
  under18: boolean;
  error: string | null;
} {
  const trimmed = dob.trim();
  if (!trimmed) {
    return { valid: false, under18: false, error: "Enter your date of birth." };
  }
  const match = trimmed.match(/^(\d{1,2})\s*\/\s*(\d{1,2})\s*\/\s*(\d{4})$/);
  if (!match) {
    return {
      valid: false,
      under18: false,
      error: "Enter a full date, like 01 / 08 / 1995.",
    };
  }
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  if (month < 1 || month > 12) {
    return { valid: false, under18: false, error: "Check the month (1 to 12)." };
  }
  const daysInMonth = new Date(year, month, 0).getDate();
  if (day < 1 || day > daysInMonth) {
    const monthName = new Date(year, month - 1, 1).toLocaleString("en-IN", { month: "long" });
    return {
      valid: false,
      under18: false,
      error: `${monthName} had ${daysInMonth} days in ${year}.`,
    };
  }
  const today = new Date();
  const birthDate = new Date(year, month - 1, day);
  let age = today.getFullYear() - birthDate.getFullYear();
  const mDiff = today.getMonth() - birthDate.getMonth();
  if (mDiff < 0 || (mDiff === 0 && today.getDate() < birthDate.getDate())) {
    age -= 1;
  }
  if (age < 18) {
    return { valid: false, under18: true, error: null };
  }
  return { valid: true, under18: false, error: null };
}
