/**
 * 2026 Holidays Map
 * Key format: YYYY-MM-DD
 */
export const HOLIDAYS_2026: Record<string, string> = {
  "2026-03-04": "Holi",
  "2026-05-27": "Idul Zuha",
  "2026-08-15": "Independence Day",
  "2026-10-02": "Mahatma Gandhi Jayanti",
  "2026-10-20": "Dussehra",
  "2026-11-09": "Diwali",
  "2026-11-24": "Guru Nanak Birthday",
  "2026-12-25": "Christmas",
};

/**
 * Format a date to YYYY-MM-DD key
 */
export function dateToKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Get holiday name for date, or undefined
 */
export function getHoliday(date: Date): string | undefined {
  return HOLIDAYS_2026[dateToKey(date)];
}
