import { Accordion } from "@/_sections/AccordionSection/components/Accordion";
import { Card } from "@/_sections/CardSection/components/Cards/Card";
import { SectionHeader } from "@/_components/SectionHeader";
import { TextBlock } from "@/_components/TextBlock";
import { ImageCarousel } from "@/_components/ImageCarousel";
import { ButtonRow } from "@/_components/ButtonRow";
import { CardGrid } from "@/_sections/CardSection";
import type {
  AboutSection as AboutSectionData,
  Card as CardData,
} from "@/sanity/types/sanity";
import styles from "./AboutSection.module.scss";

type AboutSectionProps = {
  data: AboutSectionData;
};

const renderCards = (cards: CardData[]) =>
  cards.map((card, i) => (
    <Card
      key={card._key}
      index={i + 1}
      headline={card.title}
      text={card.body}
      buttonText={card.buttonText}
      buttonVariant={card.buttonVariant}
      price={card.price}
    />
  ));

// Sektionsrubrik + blocken i den ordning redaktören lagt dem. Ny blocktyp:
// lägg till ett case här (och typen i AboutBlock i sanity.ts).
export const AboutSection = ({ data }: AboutSectionProps) => {
  const content = data.content ?? [];
  // Fallback till gamla `cards`-fältet tills korten flyttats i Studio.
  const legacyCards = content.length === 0 ? (data.cards ?? []) : [];

  return (
    <>
      <hr />
      <section className={styles.aboutSection}>
        <SectionHeader
          title={data.title}
          subtitle={data.subtitle}
          anchor={data.anchor}
        />
        {content.map((block) => {
          switch (block._type) {
            case "cardBlock":
              return (
                <CardGrid key={block._key}>
                  {renderCards(block.cards ?? [])}
                </CardGrid>
              );
            case "textBlock":
              return (
                <TextBlock
                  key={block._key}
                  title={block.title}
                  body={block.body}
                />
              );
            case "accordionBlock":
              return (
                <div key={block._key} className={styles.accordionBlock}>
                  <Accordion name={block._key} items={block.items ?? []} />
                </div>
              );
            case "imageCarousel":
              return <ImageCarousel key={block._key} data={block} />;
            case "buttonBlock":
              return <ButtonRow key={block._key} buttons={block.buttons} />;
            default:
              return null;
          }
        })}
        {legacyCards.length > 0 && (
          <CardGrid>{renderCards(legacyCards)}</CardGrid>
        )}
      </section>
    </>
  );
};
