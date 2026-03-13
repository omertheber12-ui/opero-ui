const HEBREW_DAYS: Record<number, string> = {
  0: "ראשון",
  1: "שני",
  2: "שלישי",
  3: "רביעי",
  4: "חמישי",
  5: "שישי",
  6: "שבת",
};

/**
 * Convert a standard 5-field cron expression to human-readable Hebrew.
 * Handles common patterns; falls back to the raw string for exotic ones.
 */
export function cronToHebrew(cron: string): string {
  const parts = cron.trim().split(/\s+/);
  if (parts.length !== 5) return cron;

  const [minute, hour, dayOfMonth, month, dayOfWeek] = parts;

  // Every N minutes: *\/N * * * *
  if (minute.startsWith("*/") && hour === "*" && dayOfMonth === "*" && month === "*" && dayOfWeek === "*") {
    const n = parseInt(minute.slice(2), 10);
    if (!isNaN(n)) return `כל ${n} דקות`;
  }

  // Every N hours: 0 *\/N * * *
  if (minute === "0" && hour.startsWith("*/") && dayOfMonth === "*" && month === "*" && dayOfWeek === "*") {
    const n = parseInt(hour.slice(2), 10);
    if (!isNaN(n)) return `כל ${n} שעות`;
  }

  const hh = parseInt(hour, 10);
  const mm = parseInt(minute, 10);
  if (isNaN(hh) || isNaN(mm)) return cron;

  const time = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;

  // Specific day(s) of week: 0 8 * * 1
  if (dayOfMonth === "*" && month === "*" && dayOfWeek !== "*") {
    const days = dayOfWeek.split(",").map((d) => {
      const num = parseInt(d, 10);
      return HEBREW_DAYS[num] ?? d;
    });
    if (days.length === 1) {
      return `כל יום ${days[0]} בשעה ${time}`;
    }
    return `בימים ${days.join(", ")} בשעה ${time}`;
  }

  // Specific day of month: 0 8 15 * *
  if (dayOfMonth !== "*" && month === "*" && dayOfWeek === "*") {
    return `ב-${dayOfMonth} לחודש בשעה ${time}`;
  }

  // Every day at specific time: 0 8 * * *
  if (dayOfMonth === "*" && month === "*" && dayOfWeek === "*") {
    return `כל יום בשעה ${time}`;
  }

  return cron;
}
