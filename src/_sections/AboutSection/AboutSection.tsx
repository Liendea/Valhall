import { SectionHeader } from "@/_components/SectionHeader";

import { Button } from "@/_components/Button/Button";
import { AboutPillars } from "./components/AboutPillars";

import type { AboutSection as AboutSectionData } from "@/sanity/types/sanity";
import styles from "./AboutSection.module.scss";

type AboutSectionProps = {
  data: AboutSectionData;
};

export const AboutSection = ({ data }: AboutSectionProps) => {
  const items = data.items ?? [];
  const cta = data.cta;

  if (items.length > 0) {
    return (
      <section className={styles.aboutSection}>
        <SectionHeader
          title={data.title}
          subtitle={data.subtitle}
          anchor={data.anchor}
        />
        <div className={styles.pillarsWrapper}>
          <AboutPillars items={items} id={data._key} />
          {cta?.label && cta.href && (
            <div className={styles.cta}>
              <Button text={cta.label} variant={cta.variant} href={cta.href} />
            </div>
          )}
        </div>
      </section>
    );
  }
};
