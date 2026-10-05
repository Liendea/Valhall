import type { ScheduleSection as ScheduleSectionData } from "@/sanity/types/sanity";
import { buildWeek } from "./buildWeek";

type ScheduleSectionProps = {
  data: ScheduleSectionData;
};

export const ScheduleSection = ({ data }: ScheduleSectionProps) => {
  const week = buildWeek(data.schedule);
  return <div>Schema ({week.reduce((n, d) => n + d.sessions.length, 0)} pass denna vecka)</div>;
};
