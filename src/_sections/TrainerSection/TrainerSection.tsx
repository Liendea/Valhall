import { TrainerItem } from "./Trainer/Trainer";
import { SectionHeader } from "@/_components/SectionHeader";
import type { Trainer } from "@/sanity/types/sanity";
import styles from "./TrainerSection.module.scss";

// Ren layout-wrapper, samma mönster som CardSection. Används för allt
// Trainer-innehåll från Sanity
type TrainerSectionProps = {
  title: string;
  subtitle?: string;
  anchor?: string | null;
  items: Trainer[];
};

export const TrainerSection = ({
  title,
  subtitle,
  anchor,
  items,
}: TrainerSectionProps) => {
  return (
    <>
      <hr />
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />
      <section className={styles.trainerSection}>
        <TrainerItem items={items} />
      </section>
    </>
  );
};
