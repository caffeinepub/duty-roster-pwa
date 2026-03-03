/**
 * Roster Pattern Engine
 *
 * Pattern starts 2 March 2026 (Monday):
 * Cycle of 6 days: [Night, Night, Off, Off, Morning, Morning] repeating
 */

export type DutyType = "night" | "off" | "morning" | "none";

// Roster cycle: 6-day repeating pattern starting 2 March 2026
const ROSTER_CYCLE: DutyType[] = [
  "night",
  "night",
  "off",
  "off",
  "morning",
  "morning",
];

// Start date: 2 March 2026
const ROSTER_START = new Date(2026, 2, 2); // Month is 0-indexed

/**
 * Get the duty type for a given date
 */
export function getDutyType(date: Date): DutyType {
  // Normalize both dates to midnight UTC
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const start = new Date(
    ROSTER_START.getFullYear(),
    ROSTER_START.getMonth(),
    ROSTER_START.getDate(),
  );

  const diffMs = target.getTime() - start.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return "none";
  }

  const cycleIndex = diffDays % ROSTER_CYCLE.length;
  return ROSTER_CYCLE[cycleIndex];
}

/**
 * Get display label for duty type
 */
export function getDutyLabel(duty: DutyType): string {
  switch (duty) {
    case "night":
      return "Night Duty";
    case "morning":
      return "Morning Duty";
    case "off":
      return "Day Off";
    case "none":
      return "No Duty";
  }
}

/**
 * Get Tailwind/CSS class names for duty type
 */
export function getDutyColorClass(duty: DutyType): string {
  switch (duty) {
    case "night":
      return "duty-night";
    case "morning":
      return "duty-morning";
    case "off":
      return "duty-off";
    default:
      return "";
  }
}
