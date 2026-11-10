import type { ReactNode } from "react";
import { SectionHeader } from "@/_components/SectionHeader";
import { CardGrid } from "./CardGrid";
import styles from "./PriceSection.module.scss";

type CardSectionProps = {
  title: string;
  subtitle?: string;
  anchor?: string | null;
  children: ReactNode;
};

export const PriceSection = ({
  title,
  subtitle,
  anchor,
  children,
}: CardSectionProps) => {
  return (
    <section className={styles.priceSection}>
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />
      <CardGrid>{children}</CardGrid>
    </section>
  );
};
