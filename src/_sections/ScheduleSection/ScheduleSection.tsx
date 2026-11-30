import type { ScheduleSection as ScheduleSectionData } from "@/sanity/types/sanity";
import { buildWeek } from "./buildWeek";
import styles from "./ScheduleSection.module.scss";
import { ScheduleFilter } from "./components/ScheduleFilter";

type ScheduleSectionProps = Pick<
  ScheduleSectionData,
  "title" | "subtitle" | "anchor" | "schedule"
>;

export const ScheduleSection = ({
  title,
  subtitle,
  anchor,
  schedule,
}: ScheduleSectionProps) => {
  const week = buildWeek(schedule);
  return (
    <section className={styles.scheduleSection}>
      {/* RUBRIK MED FILTER + VECKODAGAR */}
      <ScheduleFilter
        week={week}
        title={title}
        subtitle={subtitle}
        anchor={anchor}
      />
    </section>
  );
};
