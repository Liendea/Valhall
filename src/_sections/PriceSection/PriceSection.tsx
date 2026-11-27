import { SectionHeader } from "@/_components/SectionHeader";
import type { PricingCard } from "@/sanity/types/sanity";
import { PricePicker } from "./PricePicker";
import styles from "./PriceSection.module.scss";

// Prislistan: en visningsyta med det valda medlemskapet och en lista att
// välja i. Förvalt är kortet markerat som huvudalternativ i Sanity
// (`featured`), annars det första.

type PriceSectionProps = {
  title: string;
  subtitle?: string;
  anchor?: string | null;
  products: PricingCard[];
};

export const PriceSection = ({ title, subtitle, anchor, products }: PriceSectionProps) => {
  // typeof i stället för truthy-kontroll — annars försvinner 0 kr
  const cards = products.filter(
    (card) => card.product && typeof card.product.price === "number",
  );
  if (!cards.length) return null;

  const initialIndex = Math.max(
    0,
    cards.findIndex((card) => card.featured),
  );

  return (
    <section className={styles.priceSection}>
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />
      <PricePicker cards={cards} initialIndex={initialIndex} />
    </section>
  );
};
