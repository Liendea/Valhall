import type { CSSProperties } from "react";
import styles from "./PageBuilder.module.scss";
import type { PageSection } from "@/sanity/types/sanity";
import { PriceSection } from "@/_sections/PriceSection";
import { AboutSection } from "@/_sections/AboutSection";
import { FaqSection } from "@/_sections/FaqSection";
import { TrainerSection } from "@/_sections/TrainerSection";
import { ScheduleSection } from "@/_sections/ScheduleSection";
import { MembershipSection } from "@/_sections/MembershipSection";
import { TextBlock } from "@/_components/TextBlock";
import { CtaSection } from "@/_sections/CtaSection";
import { TrialSection } from "@/_sections/TrialSection";
import { ClassTypesSection } from "@/_sections/ClassTypesSection";
import { ButtonRow } from "@/_components/ButtonRow";

type PageBuilderProps = {
  sections: PageSection[] | null | undefined;
};

// Sektionstyper som har en SectionHeader och därmed får ett nummer
const NUMBERED: PageSection["_type"][] = [
  "aboutSection",
  "pricingSection",
  "accordionSection",
  "trainerSection",
  "scheduleSection",
  "membershipSection",
  "classTypesSection",
  "trialSection",
];

// Renderar en pageBuilder-array från Sanity — används av startsidan och av
// sidor skapade i Studio. Ny sektionstyp: lägg till ett case här, typen i
// PageSection (sanity.ts) och en rad i pageBuilderField.ts.
//
// Varje case skickar explicita props — komponenterna känner inte till
// Sanity-objektets form, bara sina egna props. Här sker all mappning från
// Sanity-data till komponent (t.ex. trainers → items, _key → id).
export const PageBuilder = ({ sections }: PageBuilderProps) => {
  if (!sections?.length) return null;

  // Totalen till sektionsnumren ("01 / 08"). Sätts som CSS-variabel och
  // läses av SectionHeader.
  const total = sections.filter((s) => NUMBERED.includes(s._type)).length;
  const totalStyle = {
    "--section-total": `" / ${String(total).padStart(2, "0")}"`,
  } as CSSProperties;

  // Containern ger sektionerna deras maxbredd. Tonade band når ändå
  // kanterna (box-shadow i section-band).
  return (
    <div className={styles.sections} style={totalStyle}>
      {sections.map(renderSection)}
    </div>
  );
};

const renderSection = (section: PageSection) => {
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
          products={section.products}
        />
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
          eyebrow={section.eyebrow}
          title={section.title}
          text={section.text}
          button={section.button}
          secondaryButton={section.secondaryButton}
          points={section.points}
          showNextClass={section.showNextClass}
          nextClassLabel={section.nextClassLabel}
          nextClassLevels={section.nextClassLevels}
          schedule={section.schedule}
        />
      );
    case "classTypesSection":
      return (
        <ClassTypesSection
          key={section._key}
          title={section.title}
          subtitle={section.subtitle}
          anchor={section.anchor}
          priceTag={section.priceTag}
          cardButton={section.cardButton}
          classTypes={section.classTypes}
        />
      );
    case "trialSection":
      return (
        <TrialSection
          key={section._key}
          title={section.title}
          subtitle={section.subtitle}
          anchor={section.anchor}
          headline={section.headline}
          headlineAccent={section.headlineAccent}
          steps={section.steps}
          buttons={section.buttons}
          faqTitle={section.faqTitle}
          questions={section.questions}
          faqLink={section.faqLink}
        />
      );
    default:
      return null;
  }
};
