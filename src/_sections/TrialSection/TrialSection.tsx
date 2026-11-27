import Link from "next/link";

import { Button } from "@/_components/Button/Button";
import { SectionHeader } from "@/_components/SectionHeader/SectionHeader";
import type { TrialSection as TrialSectionData } from "@/sanity/types/sanity";
import styles from "./TrialSection.module.scss";

type TrialSectionProps = Omit<TrialSectionData, "_type" | "_key">;

const number = (index: number) => String(index + 1).padStart(2, "0");

export const TrialSection = ({
  title,
  subtitle,
  anchor,
  headline,
  headlineAccent,
  steps,
  buttons,
  faqTitle,
  questions,
  faqLink,
}: TrialSectionProps) => {
  // Halvfärdiga knappar (utan text eller mål) hoppas över
  const validButtons = (buttons ?? []).filter((b) => b.label && b.href);

  return (
    <section className={styles.trialSection}>
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />

      <div className={styles.grid}>
        <div className={styles.main}>
          {(headline || headlineAccent) && (
            <p className={styles.headline}>
              {headline}
              {headline && headlineAccent && <br />}
              {headlineAccent && (
                <span className={styles.accent}>{headlineAccent}</span>
              )}
            </p>
          )}

          {steps?.length ? (
            <ol className={styles.steps}>
              {steps.map((step, index) => (
                <li key={step._key}>
                  <span className={styles.number}>{number(index)}</span>
                  <div className={styles.stepText}>
                    <h3>{step.title}</h3>
                    {step.text && <p>{step.text}</p>}
                  </div>
                </li>
              ))}
            </ol>
          ) : null}

          {validButtons.length > 0 && (
            <div className={styles.buttons}>
              {validButtons.map((button, index) => (
                <Button
                  key={button._key ?? index}
                  text={button.label!}
                  href={button.href!}
                  // Den första knappen är sektionens huvudhandling
                  variant={index === 0 ? "solid" : button.variant}
                />
              ))}
            </div>
          )}
        </div>

        {questions?.length ? (
          <div className={styles.faq}>
            {faqTitle && <p className={styles.faqTitle}>{faqTitle}</p>}
            {questions.map((item) => (
              <div key={item._key} className={styles.question}>
                <h3>{item.question}</h3>
                {item.answer && <p>{item.answer}</p>}
              </div>
            ))}
            {faqLink?.label && faqLink.href && (
              <Link href={faqLink.href} className={styles.faqLink}>
                {faqLink.label} →
              </Link>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
};
