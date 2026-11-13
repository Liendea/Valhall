import type { PageSection } from "@/sanity/types/sanity";
import { PriceSection } from "@/_sections/PriceSection";
import { Card } from "@/_sections/PriceSection/components/Cards/Card";
import { AboutSection } from "@/_sections/AboutSection";
import { FaqSection } from "@/_sections/FaqSection";
import { TrainerSection } from "@/_sections/TrainerSection";
import { ScheduleSection } from "@/_sections/ScheduleSection";
import { MembershipSection } from "@/_sections/MembershipSection";
import { TextBlock } from "@/_components/TextBlock";
import { CtaSection } from "@/_sections/CtaSection";
import { ButtonRow } from "@/_components/ButtonRow";

type PageBuilderProps = {
  sections: PageSection[] | null | undefined;
};

// Renderar en pageBuilder-array från Sanity — används av startsidan och av
// sidor skapade i Studio. Ny sektionstyp: lägg till ett case här, typen i
// PageSection (sanity.ts) och en rad i pageBuilderField.ts.
//
// Varje case skickar explicita props — komponenterna känner inte till
// Sanity-objektets form, bara sina egna props. Här sker all mappning från
// Sanity-data till komponent (t.ex. trainers → items, _key → id).
export const PageBuilder = ({ sections }: PageBuilderProps) => {
  if (!sections?.length) return null;

  return (
    <>
      {sections.map((section) => {
        switch (section._type) {
          case "aboutSection":
            return (
              <AboutSection
                key={section._key}
                id={section._key}
                title={section.title}
                subtitle={section.subtitle}
                anchor={section.anchor}
                items={section.items}
                cta={section.cta}
              />
            );
          case "pricingSection":
            return (
              <PriceSection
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
              </PriceSection>
            );
          case "accordionSection":
            return (
              <FaqSection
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
                schedule={section.schedule}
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

          case "buttonBlock":
            return <ButtonRow key={section._key} buttons={section.buttons} />;
          case "ctaSection":
            return (
              <CtaSection
                key={section._key}
                title={section.title}
                button={section.button}
                animatedTexts={section.animatedTexts}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
};
