import { TrainerItem } from "./Trainer/Trainer";
import { SectionHeader } from "@/_components/SectionHeader";
import type { Trainer } from "@/sanity/types/sanity";
import styles from "./TrainerSection.module.scss";

// Ren layout-wrapper, samma mönster som CardSection. Används för allt
// Trainer-innehåll från Sanity
type TrainerSectionProps = {
  title: string;
  subtitle?: string;
  items: Trainer[];
};

export const TrainerSection = ({
  title,
  subtitle,
  items,
}: TrainerSectionProps) => {
  return (
    <>
      <SectionHeader title={title} subtitle={subtitle} />
      <section className={styles.trainerSection}>
        <TrainerItem items={items} />
      </section>
      <hr />
    </>
  );
};
