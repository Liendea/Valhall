"use client";

import { useState } from "react";
import type { ClassType } from "@/sanity/types/sanity";
import type { ScheduleDay } from "../buildWeek";
import styles from "../ScheduleSection.module.scss";
import { Day } from "./Day";
import { ArrowIcon_down } from "@/_components/Icons/ArrowIcon-down";
import { SectionHeader } from "@/_components/SectionHeader/SectionHeader";

type ScheduleFilterProps = {
  week: ScheduleDay[];
  title: string;
  subtitle?: string;
  anchor?: string | null;
};

// Klientkomponent bara för filtret: veckan byggs på servern (buildWeek) och
// skickas hit färdig. Valt filter visar bara pass av den klasstypen; dagar
// utan matchande pass visar "Inga pass".
// Rubriken renderas här (inte i ScheduleSection) så att filtret kan ligga
// i rubrikraden och ändå dela state med veckodagarna nedanför.
export const ScheduleFilter = ({
  week,
  title,
  subtitle,
  anchor,
}: ScheduleFilterProps) => {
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

  const filter =
    classTypes.length > 1 ? (
      // Inbyggd <select>: tangentbord, skärmläsare och mobilens egen
      // väljare följer med gratis. Etiketten är kopplad via htmlFor.
      <div className={styles.filter}>
        <label htmlFor="schedule-filter" className={styles.filterLabel}>
          Visa pass
        </label>
        <div className={styles.selectWrapper}>
          <select
            id="schedule-filter"
            className={styles.filterSelect}
            value={selected ?? ""}
            onChange={(e) => setSelected(e.target.value || null)}
          >
            <option value="">Alla pass</option>
            {classTypes.map((ct) => (
              <option key={ct._id} value={ct._id}>
                {ct.name}
              </option>
            ))}
          </select>
          <ArrowIcon_down size={11} className={styles.selectIcon} />
        </div>
      </div>
    ) : null;

  return (
    <>
      <SectionHeader
        title={title}
        subtitle={subtitle}
        anchor={anchor}
        aside={filter}
      />

      <ol className={styles.week} aria-label="Veckans pass">
        {filteredWeek.map((day) => (
          <Day key={day.date} day={day} />
        ))}
      </ol>
    </>
  );
};
