"use client";

import { useEffect, useState } from "react";

import type { WeeklySchedule } from "@/sanity/types/sanity";
import { findNextSession, type NextSession } from "../nextSession";
import styles from "../CtaSection.module.scss";

type NextClassCardProps = {
  schedule: WeeklySchedule | null | undefined;
  levels: string[] | null | undefined;
  label: string;
};

// Räknas fram i webbläsaren, inte på servern: sidan kan vara cachad i timmar,
// och då skulle "nästa pass" vara nästa pass vid cachetillfället. Kortet
// visas därför först efter mount — innan dess finns inget att visa.
export const NextClassCard = ({ schedule, levels, label }: NextClassCardProps) => {
  const [next, setNext] = useState<NextSession | null>(null);

  useEffect(() => {
    // Räkna om varje minut, så att ett pass som just börjat försvinner
    const update = () => setNext(findNextSession(schedule, levels));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [schedule, levels]);

  if (!next) return null;

  const { entry, dayLabel } = next;
  const meta = [entry.classType.name, entry.trainers.map((t) => t.name).join(", ")]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className={styles.nextClass}>
      <span className={styles.nextClassLabel}>{label}</span>
      <span className={styles.nextClassTime}>
        {dayLabel} {entry.startTime}
      </span>
      {meta && <span className={styles.nextClassMeta}>{meta}</span>}
    </div>
  );
};
