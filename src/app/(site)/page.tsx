import { sanityFetch } from "@/sanity/lib/live";
import { homePageQuery } from "@/sanity/lib/queries";
import type { HomePage } from "@/sanity/types/sanity";
import { CardSection } from "@/_sections/CardSection";
import { Card } from "@/_sections/CardSection/components/Cards/Card";
import { Hero } from "@/_sections/Hero";
import { AboutSection } from "@/_sections/AboutSection";
import { AccordionSection } from "@/_sections/AccordionSection";
import { TrainerSection } from "@/_sections/TrainerSection";
import { ScheduleSection } from "@/_sections/ScheduleSection";
import { TextBlock } from "@/_components/TextBlock";
import { ImageCarousel } from "@/_components/ImageCarousel";

export default async function Home() {
  const { data } = await sanityFetch({ query: homePageQuery });
  const homePage = data as HomePage;

  return (
    <main>
      <Hero data={homePage} />
      {homePage.pageBuilder?.map((section) => {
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

          default:
            return null;
        }
      })}
    </main>
  );
}
