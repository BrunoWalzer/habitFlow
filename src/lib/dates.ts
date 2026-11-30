/**
 * A calendar day in the user's local time zone, formatted as `YYYY-MM-DD`.
 *
 * Habits are tracked per calendar day, not per instant, so every date the app
 * stores or compares is a DateKey. Never derive one from `toISOString()`:
 * that returns the UTC day, which is wrong for part of every day outside UTC.
 */
export type DateKey = string;

const DATE_KEY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function toDateKey(date: Date): DateKey {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// `new Date(year, month, day)` maps years 0-99 to 1900-1999, so the year is
// set separately. Out-of-range days roll over (Feb 30 -> Mar 2).
function localMidnight(year: number, monthIndex: number, day: number): Date {
  const date = new Date(0);
  date.setFullYear(year, monthIndex, day);
  date.setHours(0, 0, 0, 0);
  return date;
}

/** Returns local midnight of the given day. Assumes a valid DateKey. */
export function parseDateKey(key: DateKey): Date {
  const [year, month, day] = key.split("-").map(Number);
  return localMidnight(year, month - 1, day);
}

/** True only for strings in `YYYY-MM-DD` form that name a real calendar day. */
export function isDateKey(value: unknown): value is DateKey {
  if (typeof value !== "string") return false;
  const match = DATE_KEY_PATTERN.exec(value);
  if (!match) return false;
  // Invalid days roll over, so only real days survive the round trip.
  const [, year, month, day] = match;
  return toDateKey(localMidnight(Number(year), Number(month) - 1, Number(day))) === value;
}

export function addDays(key: DateKey, amount: number): DateKey {
  const date = parseDateKey(key);
  date.setDate(date.getDate() + amount);
  return toDateKey(date);
}

const LONG_DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
});

/**
 * e.g. "Monday, November 30". The UI copy is English, so the locale is fixed.
 * An invalid key (say, from corrupted storage) is returned as is rather than
 * throwing during render or rolling over to a different day.
 */
export function formatLongDate(key: DateKey): string {
  if (!isDateKey(key)) return key;
  return LONG_DATE_FORMAT.format(parseDateKey(key));
}

export function getGreeting(now: Date): string {
  const hour = now.getHours();
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 18) return "Good afternoon";
  return "Good evening";
}
