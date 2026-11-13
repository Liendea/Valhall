import { SectionHeader } from "@/_components/SectionHeader";

import { Button } from "@/_components/Button/Button";
import { AboutPillars } from "./components/AboutPillars";

import type { AboutSection as AboutSectionData } from "@/sanity/types/sanity";
import styles from "./AboutSection.module.scss";

type AboutSectionProps = Pick<
  AboutSectionData,
  "title" | "subtitle" | "anchor" | "items" | "cta"
> & {
  // Unikt per sektion — skiljer flera AboutSection på samma sida åt
  id: string;
};

export const AboutSection = ({
  id,
  title,
  subtitle,
  anchor,
  items,
  cta,
}: AboutSectionProps) => {
  if (!items?.length) return null;

  return (
    <section className={styles.aboutSection}>
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />
      <div className={styles.pillarsWrapper}>
        <AboutPillars items={items} id={id} />
        {cta?.label && cta.href && (
          <div className={styles.cta}>
            <Button text={cta.label} variant={cta.variant} href={cta.href} />
          </div>
        )}
      </div>
    </section>
  );
};
