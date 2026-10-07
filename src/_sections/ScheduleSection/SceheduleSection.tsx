import type { ScheduleSection as ScheduleSectionData } from "@/sanity/types/sanity";
import { buildWeek } from "./buildWeek";
import styles from "./ScheduleSection.module.scss";
import { SectionHeader } from "@/_components/SectionHeader/SectionHeader";
import { Day } from "./components/Day";

type ScheduleSectionProps = {
  title: string;
  subtitle?: string;
  anchor?: string | null;
  data: ScheduleSectionData;
};

export const ScheduleSection = ({
  title,
  subtitle,
  anchor,
  data,
}: ScheduleSectionProps) => {
  const week = buildWeek(data.schedule);
  return (
    <>
      <hr />
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />
      <section className={styles.scheduleSection}>
        {/* VECKO DAG*/}
        {week.map((day) => (
          <Day key={day.date} day={day} />
        ))}
      </section>
    </>
  );
};
