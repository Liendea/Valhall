import type { ScheduleSection as ScheduleSectionData } from "@/sanity/types/sanity";
import { buildWeek } from "./buildWeek";
import styles from "./ScheduleSection.module.scss";
import { SectionHeader } from "@/_components/SectionHeader/SectionHeader";
import { Day } from "./components/Day";

type ScheduleSectionProps = {
  title: string;
  subtitle?: string;
  data: ScheduleSectionData;
};

export const ScheduleSection = ({
  title,
  subtitle,
  data,
}: ScheduleSectionProps) => {
  const week = buildWeek(data.schedule);
  return (
    <>
      <SectionHeader title={title} subtitle={subtitle} />
      <section className={styles.scheduleSection}>
        {/* VECKO DAG*/}
        {week.map((day) => (
          <Day key={day.date} day={day} />
        ))}
      </section>
    </>
  );
};
