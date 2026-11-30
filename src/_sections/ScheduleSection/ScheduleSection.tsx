import type { ScheduleSection as ScheduleSectionData } from "@/sanity/types/sanity";
import { buildWeek } from "./buildWeek";
import styles from "./ScheduleSection.module.scss";
import { SectionHeader } from "@/_components/SectionHeader/SectionHeader";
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
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />

      {/* FILTER + VECKODAGAR */}
      <ScheduleFilter week={week} />
    </section>
  );
};
