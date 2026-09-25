import styles from "./SectionHeader.module.scss";
import Image from "next/image";

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
};

export const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => {
  return (
    <div className={styles.sectionHeader}>
      <div className={styles.sectionTitle}>
        <Image
          src="/icons/Arrow.svg"
          alt="Arrow right"
          className={styles.arrow}
          width={44}
          height={38}
        />
        <h3>{title}</h3>
      </div>
      {subtitle && <h4 className={styles.sectionSubtitle}>{subtitle}</h4>}
    </div>
  );
};
