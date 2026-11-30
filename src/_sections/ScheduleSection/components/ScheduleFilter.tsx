"use client";

import { useState } from "react";
import type { ClassType } from "@/sanity/types/sanity";
import type { ScheduleDay } from "../buildWeek";
import styles from "../ScheduleSection.module.scss";
import { Day } from "./Day";

type ScheduleFilterProps = {
  week: ScheduleDay[];
};

// Klientkomponent bara för filtret: veckan byggs på servern (buildWeek) och
// skickas hit färdig. Valt filter visar bara pass av den klasstypen; dagar
// utan matchande pass visar "Inga pass".
export const ScheduleFilter = ({ week }: ScheduleFilterProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  // Unika klasstyper i den ordning de först förekommer i veckan
  const classTypes = week
    .flatMap((day) => day.sessions.map((s) => s.classType))
    .reduce<ClassType[]>(
      (list, ct) => (list.some((c) => c._id === ct._id) ? list : [...list, ct]),
      [],
    );

  const filteredWeek = selected
    ? week.map((day) => ({
        ...day,
        sessions: day.sessions.filter((s) => s.classType._id === selected),
      }))
    : week;

  return (
    <>
      {classTypes.length > 1 && (
        <div
          className={styles.filter}
          role="group"
          aria-label="Filtrera schemat på passtyp"
        >
          <button
            type="button"
            className={styles.filterButton}
            aria-pressed={selected === null}
            onClick={() => setSelected(null)}
          >
            Alla pass
          </button>
          {classTypes.map((ct) => (
            <button
              key={ct._id}
              type="button"
              className={styles.filterButton}
              aria-pressed={selected === ct._id}
              // Andra trycket på samma filter nollställer
              onClick={() => setSelected(selected === ct._id ? null : ct._id)}
            >
              {ct.name}
            </button>
          ))}
        </div>
      )}

      {filteredWeek.map((day) => (
        <Day key={day.date} day={day} />
      ))}
    </>
  );
};
