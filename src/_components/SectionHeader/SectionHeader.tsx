import styles from "./SectionHeader.module.scss";
import { SectionArrowIcon } from "../Icons/SectionArrowIcon";

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  // Ankare för menylänkar — sitter här eftersom rubriken är sektionens topp.
  anchor?: string | null;
};

export const SectionHeader = ({
  title,
  subtitle,
  anchor,
}: SectionHeaderProps) => {
  return (
    <div id={anchor ?? undefined} className={styles.sectionHeader}>
      <div className={styles.sectionTitle}>
        <SectionArrowIcon className={styles.arrow} />
        <h2>{title}</h2>
      </div>
      {subtitle && <h3 className={styles.sectionSubtitle}>{subtitle}</h3>}
    </div>
  );
};
