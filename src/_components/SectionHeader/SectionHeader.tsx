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
        <h3>{title}</h3>
      </div>
      {subtitle && <h4 className={styles.sectionSubtitle}>{subtitle}</h4>}
    </div>
  );
};
