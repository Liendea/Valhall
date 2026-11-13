import { Button } from "@/_components/Button/Button";
import type { CtaSection as CtaSectionData } from "@/sanity/types/sanity";
import styles from "./CtaSection.module.scss";
import { AnimatedText } from "./components/AnimatedText";

type CtaSectionProps = Pick<
  CtaSectionData,
  "title" | "animatedTexts" | "button"
>;

export const CtaSection = ({
  title,
  animatedTexts,
  button,
}: CtaSectionProps) => {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.ctaSectionContent}>
        <h2 className={styles.ctaSectionTitle}>{title}</h2>
        <h4 className={styles.ctaSectionText}>
          <AnimatedText texts={animatedTexts ?? []} />
        </h4>

        {button?.label && button.href && (
          <Button
            text={button.label}
            variant={button.variant}
            href={button.href}
          />
        )}
      </div>
    </section>
  );
};
