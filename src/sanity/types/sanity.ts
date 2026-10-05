import type { SanityImageSource } from "@sanity/image-url";
import type { WeekdayField } from "@/sanity/lib/weekdays";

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

export type ClassType = {
  _id: string;
  name: string;
  level?: string;
};

export type SessionTrainer = {
  _id: string;
  name: string;
};

type SessionBase = {
  _key: string;
  startTime: string;
  endTime: string;
  // null om passet pekar på en klasstyp som tagits bort/avpublicerats
  classType: ClassType | null;
  trainers?: SessionTrainer[] | null;
};

// Ordinarie pass — upprepas varje vecka
export type ScheduleSession = SessionBase & {
  cancellations?: { _key: string; date: string; reason?: string }[] | null;
};

// Engångspass på ett specifikt datum
export type ExtraSession = SessionBase & {
  date: string;
  note?: string;
};

export type WeeklySchedule = {
  [Day in WeekdayField]?: ScheduleSession[] | null;
} & {
  closedDays?: { _key: string; date: string; reason?: string }[] | null;
  extraSessions?: ExtraSession[] | null;
};

export interface ScheduleSection extends SectionHeader {
  _type: "scheduleSection";
  _key: string;
  schedule: WeeklySchedule | null;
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
