import { Accordion } from "@/_sections/AccordionSection/components/Accordion";
import { SectionHeader } from "@/_components/SectionHeader";
import type { AccordionItem } from "@/sanity/types/sanity";
import styles from "./AccordionSection.module.scss";

// Ren layout-wrapper, samma mönster som CardSection. Används för allt
// accordion-innehåll från Sanity (FAQ, värderingar osv.).
type AccordionSectionProps = {
  name: string;
  title: string;
  subtitle?: string;
  anchor?: string | null;
  items: AccordionItem[];
};

export const AccordionSection = ({
  name,
  title,
  subtitle,
  anchor,
  items,
}: AccordionSectionProps) => {
  return (
    <>
      <hr />
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />
      <section className={styles.accordionSection}>
        <Accordion name={name} items={items} />
      </section>
    </>
  );
};
