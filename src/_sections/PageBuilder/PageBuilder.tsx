import type { PageSection } from "@/sanity/types/sanity";
import { CardSection } from "@/_sections/CardSection";
import { Card } from "@/_sections/CardSection/components/Cards/Card";
import { AboutSection } from "@/_sections/AboutSection";
import { AccordionSection } from "@/_sections/AccordionSection";
import { TrainerSection } from "@/_sections/TrainerSection";
import { ScheduleSection } from "@/_sections/ScheduleSection";
import { MembershipSection } from "@/_sections/MembershipSection";
import { TextBlock } from "@/_components/TextBlock";
import { ImageCarousel } from "@/_components/ImageCarousel";
import { ButtonRow } from "@/_components/ButtonRow";

type PageBuilderProps = {
  sections: PageSection[] | null | undefined;
};

// Renderar en pageBuilder-array från Sanity — används av startsidan och av
// sidor skapade i Studio. Ny sektionstyp: lägg till ett case här, typen i
// PageSection (sanity.ts) och en rad i pageBuilderField.ts.
export const PageBuilder = ({ sections }: PageBuilderProps) => {
  if (!sections?.length) return null;

  return (
    <>
      {sections.map((section) => {
        switch (section._type) {
          case "aboutSection":
            return <AboutSection key={section._key} data={section} />;
          case "pricingSection":
            return (
              <CardSection
                key={section._key}
                title={section.title}
                subtitle={section.subtitle}
                anchor={section.anchor}
              >
                {section.products.map((pricingCard) => (
                  <Card
                    key={pricingCard._key}
                    price={pricingCard.product.price}
                    headline={pricingCard.product.name}
                    text={pricingCard.product.description}
                    buttonText={pricingCard.buttonText}
                    buttonVariant={pricingCard.buttonVariant}
                    memberType={pricingCard.product.memberType ?? undefined}
                  />
                ))}
              </CardSection>
            );
          case "accordionSection":
            return (
              <AccordionSection
                key={section._key}
                name={section._key}
                title={section.title}
                subtitle={section.subtitle}
                anchor={section.anchor}
                items={section.items}
              />
            );
          case "trainerSection":
            return (
              <TrainerSection
                key={section._key}
                title={section.title}
                subtitle={section.subtitle}
                anchor={section.anchor}
                items={section.trainers}
              />
            );
          case "scheduleSection":
            return (
              <ScheduleSection
                key={section._key}
                title={section.title}
                subtitle={section.subtitle}
                anchor={section.anchor}
                data={section}
              />
            );
          case "membershipSection":
            return (
              <MembershipSection
                key={section._key}
                title={section.title}
                subtitle={section.subtitle}
                anchor={section.anchor}
              />
            );
          case "textBlock":
            return (
              <TextBlock
                key={section._key}
                title={section.title}
                body={section.body}
              />
            );
          case "imageCarousel":
            return <ImageCarousel key={section._key} data={section} />;
          case "buttonBlock":
            return <ButtonRow key={section._key} buttons={section.buttons} />;

          default:
            return null;
        }
      })}
    </>
  );
};
