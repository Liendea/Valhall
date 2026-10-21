import { Suspense } from "react";

import { SectionHeader } from "@/_components/SectionHeader";
import { sanityFetch } from "@/sanity/lib/live";
import { membershipFormProductsQuery } from "@/sanity/lib/queries";
import { MembershipForm } from "./components/MembershipForm";
import type { MembershipOption } from "./types/types";
import Image from "next/image";

type MembershipSectionProps = {
  title: string;
  subtitle?: string;
  anchor?: string | null;
};

// Serverkomponent: hämtar valbara medlemskap och skickar dem till
// formuläret, som är en klientkomponent.
export const MembershipSection = async ({
  title,
  subtitle,
  anchor,
}: MembershipSectionProps) => {
  const { data } = await sanityFetch({ query: membershipFormProductsQuery });
  const products = (data ?? []) as MembershipOption[];

  return (
    <section className="membershipSection">
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />
      {/* useSearchParams i formuläret kräver en Suspense-gräns för att
          resten av sidan ska kunna förrenderas */}

      <Suspense>
        <MembershipForm products={products} />
      </Suspense>
    </section>
  );
};
