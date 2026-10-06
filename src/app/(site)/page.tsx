import { sanityFetch } from "@/sanity/lib/live";
import { homePageQuery } from "@/sanity/lib/queries";
import type { HomePage } from "@/sanity/types/sanity";
import { CardSection } from "@/_sections/CardSection";
import { Card } from "@/_components/Cards/Card";
import { Hero } from "@/_sections/Hero";
import { AccordionSection } from "@/_sections/AccordionSection";
import { TrainerSection } from "@/_sections/TrainerSection";
import { ScheduleSection } from "@/_sections/ScheduleSection";

export default async function Home() {
  const { data } = await sanityFetch({ query: homePageQuery });
  const homePage = data as HomePage;

  return (
    <main>
      <Hero data={homePage} />
      {homePage.pageBuilder?.map((section) => {
        switch (section._type) {
          case "aboutSection":
            return (
              <CardSection
                key={section._key}
                title={section.title}
                subtitle={section.subtitle}
              >
                {section.cards.map((card, i) => (
                  <Card
                    key={card._key}
                    index={i + 1}
                    headline={card.title}
                    text={card.body}
                    buttonText={card.buttonText}
                    buttonVariant={card.buttonVariant}
                  />
                ))}
              </CardSection>
            );
          case "pricingSection":
            return (
              <CardSection
                key={section._key}
                title={section.title}
                subtitle={section.subtitle}
              >
                {section.products.map((pricingCard) => (
                  <Card
                    key={pricingCard._key}
                    price={pricingCard.product.price}
                    headline={pricingCard.product.name}
                    text={pricingCard.product.description}
                    buttonText={pricingCard.buttonText}
                    buttonVariant={pricingCard.buttonVariant}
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
                items={section.items}
              />
            );
          case "trainerSection":
            return (
              <TrainerSection
                key={section._key}
                title={section.title}
                subtitle={section.subtitle}
                items={section.trainers}
              />
            );
          case "scheduleSection":
            return (
              <ScheduleSection
                key={section._key}
                title={section.title}
                subtitle={section.subtitle}
                data={section}
              />
            );

          default:
            return null;
        }
      })}
    </main>
  );
}
