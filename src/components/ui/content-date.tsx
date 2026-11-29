import type { ContentDate } from "@/types/content";

/** Preserve known precision and omit invalid dates instead of silently rolling them forward. */
export function ContentDateText({ date }: { date?: ContentDate }) {
  if (!date || !Number.isInteger(date.year) || date.year < 1 || date.year > 9999) return null;
  const year = String(date.year).padStart(4, "0");
  if (date.month === undefined) return date.day === undefined ? <time dateTime={year}>{date.year}</time> : null;
  if (!Number.isInteger(date.month) || date.month < 1 || date.month > 12) return null;
  if (date.day !== undefined && (!Number.isInteger(date.day) || date.day < 1 || date.day > 31)) return null;
  const value = new Date(0);
  value.setUTCFullYear(date.year, date.month - 1, date.day ?? 1);
  if (value.getUTCMonth() !== date.month - 1) return null;
  const dateTime = `${year}-${String(date.month).padStart(2, "0")}${date.day === undefined ? "" : `-${String(date.day).padStart(2, "0")}`}`;
  const label = new Intl.DateTimeFormat("en", {
    year: "numeric", month: "short", day: date.day === undefined ? undefined : "numeric", timeZone: "UTC",
  }).format(value);
  return <time dateTime={dateTime}>{label}</time>;
}
