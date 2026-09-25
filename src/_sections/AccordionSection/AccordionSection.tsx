import { Accordion } from "@/_components/Accordion";
import { SectionHeader } from "@/_components/SectionHeader";
import type { AccordionItem } from "@/sanity/types/sanity";
import styles from "./AccordionSection.module.scss";

// Ren layout-wrapper, samma mönster som CardSection. Används för allt
// accordion-innehåll från Sanity (FAQ, värderingar osv.).
type AccordionSectionProps = {
  name: string;
  title: string;
  subtitle?: string;
  items: AccordionItem[];
};

export const AccordionSection = ({
  name,
  title,
  subtitle,
  items,
}: AccordionSectionProps) => {
  return (
    <>
      <SectionHeader title={title} subtitle={subtitle} />
      <section className={styles.accordionSection}>
        <Accordion name={name} items={items} />
      </section>
      <hr />
    </>
  );
};
