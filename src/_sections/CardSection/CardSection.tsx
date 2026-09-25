import type { ReactNode } from "react";

import { SectionHeader } from "@/_components/SectionHeader";
import styles from "./CardSection.module.scss";

// Ren layout-wrapper — vet ingenting om var korten kommer ifrån. Används av
// både aboutSection (embeddade kort, nummer 01/02/03) och pricingSection
// (membershipProduct-referenser, pris istället för nummer). Den datan
// mappas till <Card>-props i page.tsx, där _type redan skiljer dem åt.
type CardSectionProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export const CardSection = ({ title, subtitle, children }: CardSectionProps) => {
  return (
    <>
      <SectionHeader title={title} subtitle={subtitle} />
      <section className={styles.CardSection}>{children}</section>
      <hr />
    </>
  );
};
