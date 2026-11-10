import { Accordion } from "@/_sections/FaqSection/components/Accordion";
import { SectionHeader } from "@/_components/SectionHeader";
import type { AccordionItem } from "@/sanity/types/sanity";
import styles from "./FaqSection.module.scss";

// Ren layout-wrapper, samma mönster som CardSection. Används för allt
// accordion-innehåll från Sanity (FAQ, värderingar osv.).
type FaqSectionProps = {
  name: string;
  title: string;
  subtitle?: string;
  anchor?: string | null;
  items: AccordionItem[];
};

export const FaqSection = ({
  name,
  title,
  subtitle,
  anchor,
  items,
}: FaqSectionProps) => {
  return (
    <section className={styles.faqSection}>
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />

      <Accordion name={name} items={items} />
    </section>
  );
};
