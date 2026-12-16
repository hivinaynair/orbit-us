/** "11 / 04 / 1997" -> "1997-04-11". Returns null if not a real date. */
export function dobToIso(dob: string): string | null {
  const match = dob.trim().match(/^(\d{1,2})\s*\/\s*(\d{1,2})\s*\/\s*(\d{4})$/);
  if (!match) return null;
  const [day, month, year] = [Number(match[1]), Number(match[2]), Number(match[3])];
  const probe = new Date(Date.UTC(year, month - 1, day));
  if (probe.getUTCMonth() !== month - 1 || probe.getUTCDate() !== day) return null;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** "1997-04-11" -> "11 / 04 / 1997". */
export function isoToDob(iso: string | null | undefined): string {
  if (!iso) return "";
  const [year, month, day] = iso.split("-");
  return `${day} / ${month} / ${year}`;
}

/** "6:20 am", "06:20 AM", "18:20" -> "06:20" / "18:20". Returns null if unreadable. */
export function timeTo24h(text: string): string | null {
  const match = text
    .trim()
    .toLowerCase()
    .match(/^(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?$/);
  if (!match) return null;
  let hour = Number(match[1]);
  const minute = Number(match[2] ?? "0");
  const meridiem = match[3];
  if (minute > 59) return null;
  if (meridiem) {
    if (hour < 1 || hour > 12) return null;
    if (meridiem === "am" && hour === 12) hour = 0;
    if (meridiem === "pm" && hour !== 12) hour += 12;
  } else if (hour > 23) {
    return null;
  }
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

/** "18:20:00" -> "6:20 PM". */
export function time24hToLabel(value: string | null | undefined): string {
  if (!value) return "";
  const [h = 0, m = 0] = value.split(":").map(Number);
  const meridiem = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${String(hour).padStart(2, "0")}:${String(m).padStart(2, "0")} ${meridiem}`;
}

/**
 * Keeps a typed date as "DD / MM / YYYY": digits only, slashes added as you type.
 * "29021997" and "11-04-1997" both become "29 / 02 / 1997". Backspace over a slash
 * removes the digit before it.
 */
export function formatDobInput(next: string, prev: string): string {
  let digits = next.replace(/\D/g, "").slice(0, 8);
  const prevDigits = prev.replace(/\D/g, "");
  if (next.length < prev.length && digits === prevDigits) digits = digits.slice(0, -1);
  const parts = [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean);
  return parts.join(" / ");
}

/** True once all eight digits of a date are typed. */
export function dobComplete(dob: string): boolean {
  return dob.replace(/\D/g, "").length === 8;
}
