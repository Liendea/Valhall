import { Button } from "@/_components/Button/Button";
import type { CtaSection as CtaSectionData } from "@/sanity/types/sanity";
import styles from "./CtaSection.module.scss";
import { NextClassCard } from "./components/NextClassCard";
import { Square } from "@/_components/Icons/Square";

type CtaSectionProps = Omit<CtaSectionData, "_type" | "_key">;

const number = (index: number) => String(index + 1).padStart(2, "0");

export const CtaSection = ({
  eyebrow,
  title,
  text,
  button,
  secondaryButton,
  points,
  showNextClass,
  nextClassLabel,
  nextClassLevels,
  schedule,
}: CtaSectionProps) => {
  const hasPrimary = Boolean(button?.label && button.href);
  const hasSecondary = Boolean(secondaryButton?.label && secondaryButton.href);
  const hasAside = Boolean(showNextClass || points?.length);

  return (
    <section className={styles.ctaSection}>
      <div className={styles.card}>
        <div className={styles.main}>
          {eyebrow && (
            <div className={styles.eyebrow}>
              <Square size={8} /> {eyebrow}
            </div>
          )}
          <h2 className={styles.title}>{title}</h2>
          {text && <p className={styles.text}>{text}</p>}

          {(hasPrimary || hasSecondary) && (
            <div className={styles.buttons}>
              {hasPrimary && (
                <Button
                  text={button!.label!}
                  href={button!.href!}
                  variant="solid"
                />
              )}
              {hasSecondary && (
                <Button
                  text={secondaryButton!.label!}
                  href={secondaryButton!.href!}
                  variant={secondaryButton!.variant}
                />
              )}
            </div>
          )}
        </div>

        {hasAside && (
          <div className={styles.aside}>
            {showNextClass && (
              <NextClassCard
                schedule={schedule}
                levels={nextClassLevels}
                label={nextClassLabel || "Nästa pass"}
              />
            )}
            {points?.length ? (
              <ul className={styles.points}>
                {points.map((point, index) => (
                  <li key={`${index}-${point}`}>
                    <span className={styles.number}>{number(index)}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
};
