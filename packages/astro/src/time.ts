/** Offset (minutes east of UTC) that `timeZone` had at instant `ms`. */
function offsetAt(ms: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  }).formatToParts(new Date(ms));
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const asUtc = Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    get("hour"),
    get("minute"),
    get("second"),
  );
  return Math.round((asUtc - Math.floor(ms / 1000) * 1000) / 60000);
}

/**
 * Local civil date + time in an IANA zone to a UTC Date. Uses the tz database, which carries
 * India's historical offsets (e.g. +06:30 war time 1942-45, Calcutta/Bombay time before 1955).
 * `tz` may also be a fixed offset in hours (east positive).
 */
export function localToUtc(date: string, time: string, tz: string | number): Date {
  const [y = 0, mo = 1, d = 1] = date.split("-").map(Number);
  const [h = 0, mi = 0] = time.split(":").map(Number);
  const wall = Date.UTC(y, mo - 1, d, h, mi);
  if (typeof tz === "number") return new Date(wall - tz * 3600_000);
  // Two passes settle the offset across DST/zone changes.
  let guess = wall - offsetAt(wall, tz) * 60_000;
  guess = wall - offsetAt(guess, tz) * 60_000;
  return new Date(guess);
}
