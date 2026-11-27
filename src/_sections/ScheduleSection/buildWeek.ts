import {
  WEEKDAYS,
  weekdayIndex,
  type WeekdayField,
} from "@/sanity/lib/weekdays";
import type {
  ClassType,
  SessionTrainer,
  WeeklySchedule,
} from "@/sanity/types/sanity";

// Slår ihop det återkommande veckoschemat med undantagen för en specifik
// vecka. Ren funktion utan React — lätt att testa och att flytta mellan
// server- och klientkomponent.

const TIME_ZONE = "Europe/Stockholm";

export type ScheduleEntry = {
  _key: string;
  classType: ClassType;
  startTime: string;
  endTime: string;
  trainers: SessionTrainer[];
  isExtra: boolean;
  isCancelled: boolean;
  // Anledning till inställt pass, eller notering på extrapass
  note?: string;
};

export type ScheduleDay = {
  field: WeekdayField;
  label: string;
  date: string; // YYYY-MM-DD
  isToday: boolean;
  closedReason?: string;
  isClosed: boolean;
  sessions: ScheduleEntry[];
};

// Dagens datum i Stockholm som YYYY-MM-DD (sv-SE formaterar just så),
// oberoende av vilken tidszon servern kör i.
export function todayInStockholm(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function addDays(isoDate: string, days: number): string {
  const d = new Date(`${isoDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function buildWeek(
  schedule: WeeklySchedule | null | undefined,
  referenceDate: string = todayInStockholm(),
): ScheduleDay[] {
  const monday = addDays(referenceDate, -weekdayIndex(referenceDate));

  return WEEKDAYS.map(({ field, label }, i) => {
    const date = addDays(monday, i);
    const closed = schedule?.closedDays?.find((d) => d.date === date);

    const recurring: ScheduleEntry[] = (schedule?.[field] ?? []).flatMap(
      (s) => {
        if (!s.classType) return [];
        const cancellation = s.cancellations?.find((c) => c.date === date);
        return [
          {
            _key: s._key,
            classType: s.classType,
            startTime: s.startTime,
            endTime: s.endTime,
            trainers: s.trainers ?? [],
            isExtra: false,
            isCancelled: Boolean(closed || cancellation),
            note: cancellation?.reason ?? closed?.reason,
          },
        ];
      },
    );

    // Extrapass visas även på stängda dagar — de har lagts till medvetet
    // för just det datumet.
    const extras: ScheduleEntry[] = (schedule?.extraSessions ?? []).flatMap(
      (e) =>
        e.date === date && e.classType
          ? [
              {
                _key: e._key,
                classType: e.classType,
                startTime: e.startTime,
                endTime: e.endTime,
                trainers: e.trainers ?? [],
                isExtra: true,
                isCancelled: false,
                note: e.note,
              },
            ]
          : [],
    );

    return {
      field,
      label,
      date,
      isToday: date === referenceDate,
      isClosed: Boolean(closed),
      closedReason: closed?.reason,
      // HH:MM är nollutfyllt (validerat i Sanity), så strängsortering räcker
      sessions: [...recurring, ...extras].sort((a, b) =>
        a.startTime.localeCompare(b.startTime),
      ),
    };
  });
}
