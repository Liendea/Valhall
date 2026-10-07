import type { PortableTextBlock } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";
import type { WeekdayField } from "@/sanity/lib/weekdays";

export type SectionHeader = {
  title: string;
  subtitle?: string;
  // Sektionens id på sidan, utan "#". Saknas om redaktören inte satt något.
  anchor?: string | null;
};

export type NavLink = {
  _key: string;
  label: string;
  // Ankaret till en sektion på startsidan, utan "#"
  target: string;
};

export type AccordionItem = {
  _key: string;
  title: string;
  body?: PortableTextBlock[] | null;
  // Äldre fält (ren text), används bara som fallback när `body` är tomt
  text?: string | null;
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
  price?: number;
  // Saknas (eller ignoreras) när buttonVariant är "none"
  buttonText?: string | null;
  buttonVariant: "simple" | "primary" | "none";
};

// Blocken som kan ligga i aboutSection.content
export type CardBlock = {
  _type: "cardBlock";
  _key: string;
  cards?: Card[] | null;
};

export type AccordionBlock = {
  _type: "accordionBlock";
  _key: string;
  items?: AccordionItem[] | null;
};

// Bildkarusell. Kan ligga i pageBuilder eller i aboutSection.content.
export type CarouselImage = {
  _key: string;
  asset?: { _ref?: string };
  hotspot?: unknown;
  crop?: unknown;
  alt?: string | null;
};

export type ImageCarousel = {
  _type: "imageCarousel";
  _key: string;
  images?: CarouselImage[] | null;
};

export type AboutBlock = CardBlock | TextBlock | AccordionBlock | ImageCarousel;

export interface AboutSection extends SectionHeader {
  _type: "aboutSection";
  _key: string;
  content?: AboutBlock[] | null;
  // Äldre fält, används bara som fallback när `content` är tomt
  cards?: Card[] | null;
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

// Fristående textblock i pageBuilder. Ingen SectionHeader, inget ankare.
export type TextBlock = {
  _type: "textBlock";
  _key: string;
  title: string;
  body: PortableTextBlock[] | null;
};

export type PageSection =
  | AccordionSection
  | AboutSection
  | TrainerSection
  | PricingSection
  | ScheduleSection
  | TextBlock
  | ImageCarousel;

export type LinkButton = {
  _key: string;
  label: string;
  variant: "simple" | "primary";
  linkType: "section" | "url";
  // Ankare utan "#", satt när linkType är "section"
  target?: string | null;
  // Satt när linkType är "url"
  href?: string | null;
};

export type HomePage = {
  heroTitle: string;
  heroSubtitle?: string;
  heroImage?: unknown;
  heroButtons?: LinkButton[] | null;
  pageBuilder: PageSection[];
};
