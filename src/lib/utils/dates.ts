// Parses a "YYYY-MM-DD" date-only string as local time.
// `new Date("2026-12-01")` parses as UTC midnight, which shifts the
// rendered day/month back one day in timezones behind UTC.
export function parseDateOnly(value: string): Date {
  const [y, m, d] = value.split("T")[0].split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}
