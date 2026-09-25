import type { SanityImageSource } from "@sanity/image-url";

export type SectionHeader = {
  title: string;
  subtitle?: string;
};

export type AccordionItem = {
  _key: string;
  title: string;
  text?: string;
};

export interface AccordionSection extends SectionHeader {
  _type: "accordionSection";
  _key: string;
  items: AccordionItem[];
}

export type Card = {
  _key: string;
  title: string;
  body?: string;
  buttonText: string;
  buttonVariant: "simple" | "primary";
};

export interface AboutSection extends SectionHeader {
  _type: "aboutSection";
  _key: string;
  cards: Card[];
}

export type Trainer = {
  _id: string;
  name: string;
  photo: SanityImageSource;
  bio?: string;
  classes?: string[];
};

export interface TrainerSection extends SectionHeader {
  _type: "trainerSection";
  _key: string;
  trainers: Trainer[];
}

export type MembershipProduct = {
  _id: string;
  name: string;
  price: number;
  description?: string;
  billingPeriod?: "one-time" | "monthly" | "yearly";
};

export type PricingCard = {
  _key: string;
  buttonText: string;
  buttonVariant: "simple" | "primary";
  product: MembershipProduct;
};

export interface PricingSection extends SectionHeader {
  _type: "pricingSection";
  _key: string;
  products: PricingCard[];
}

export type ScheduleClass = {
  _id: string;
  className: string;
  day: string;
  startTime?: string;
  endTime?: string;
  trainer?: { name: string };
};

export interface ScheduleSection extends SectionHeader {
  _type: "scheduleSection";
  _key: string;
  classes: ScheduleClass[];
}

export type PageSection =
  | AccordionSection
  | AboutSection
  | TrainerSection
  | PricingSection
  | ScheduleSection;

export type HomePage = {
  heroTitle: string;
  heroSubtitle?: string;
  heroImage?: unknown;
  pageBuilder: PageSection[];
};
