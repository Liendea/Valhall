import type { ReactNode } from "react";
import styles from "./SectionHeader.module.scss";
import { SectionArrowIcon } from "../Icons/SectionArrowIcon";

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  // Ankare för menylänkar — sitter här eftersom rubriken är sektionens topp.
  anchor?: string | null;
  // Valfritt innehåll till höger om rubriken (t.ex. ett filter). Hamnar
  // under rubrik och undertext på mobil.
  aside?: ReactNode;
};

export const SectionHeader = ({
  title,
  subtitle,
  anchor,
  aside,
}: SectionHeaderProps) => {
  return (
    <div
      id={anchor ?? undefined}
      className={`${styles.sectionHeader} ${aside ? styles.withAside : ""}`}
    >
      {/* Numret räknas med en CSS-räknare (se SCSS) — dekoration, så dolt
          för skärmläsare */}
      <span className={styles.index} aria-hidden="true" />
      <div className={styles.sectionTitle}>
        <SectionArrowIcon className={styles.arrow} />
        <h2>{title}</h2>
      </div>
      {subtitle && <p className={styles.sectionSubtitle}>{subtitle}</p>}
      {aside && <div className={styles.aside}>{aside}</div>}
    </div>
  );
};
