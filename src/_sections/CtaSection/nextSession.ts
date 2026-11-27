import {
  addDays,
  buildWeek,
  todayInStockholm,
  type ScheduleEntry,
} from "@/_sections/ScheduleSection/buildWeek";
import type { WeeklySchedule } from "@/sanity/types/sanity";

export type NextSession = {
  entry: ScheduleEntry;
  // "Idag", "Imorgon" eller veckodagen
  dayLabel: string;
};

// Klockslaget i Stockholm som HH:MM, jämförbart som sträng med passens
// starttid (som är nollutfylld, validerad i Sanity).
function timeInStockholm(now: Date): string {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Stockholm",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(now);
}

// Första passet som inte har börjat och inte är inställt, denna vecka eller
// nästa. Tom `levels` = alla nivåer. Ren funktion — `now` går att styra i test.
export function findNextSession(
  schedule: WeeklySchedule | null | undefined,
  levels: string[] | null | undefined,
  now: Date = new Date(),
): NextSession | null {
  if (!schedule) return null;

  const today = todayInStockholm(now);
  const tomorrow = addDays(today, 1);
  const time = timeInStockholm(now);
  const matchesLevel = (entry: ScheduleEntry) =>
    !levels?.length || levels.includes(entry.classType.level ?? "");

  const days = [
    ...buildWeek(schedule, today),
    ...buildWeek(schedule, addDays(today, 7)),
  ];

  for (const day of days) {
    if (day.date < today) continue;
    const entry = day.sessions.find(
      (session) =>
        !session.isCancelled &&
        matchesLevel(session) &&
        (day.date > today || session.startTime > time),
    );
    if (entry) {
      const dayLabel =
        day.date === today ? "Idag" : day.date === tomorrow ? "Imorgon" : day.label;
      return { entry, dayLabel };
    }
  }
  return null;
}
