import type { ReactNode } from "react";
import { SectionHeader } from "@/_components/SectionHeader";
import { CardGrid } from "./CardGrid";

export { CardGrid };

// Ren layout-wrapper — vet ingenting om var korten kommer ifrån. Används av
// pricingSection (membershipProduct-referenser). Den datan mappas till
// <Card>-props i page.tsx.
type CardSectionProps = {
  title: string;
  subtitle?: string;
  anchor?: string | null;
  children: ReactNode;
};

export const CardSection = ({
  title,
  subtitle,
  anchor,
  children,
}: CardSectionProps) => {
  return (
    <>
      <hr />
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />
      <CardGrid>{children}</CardGrid>
    </>
  );
};
