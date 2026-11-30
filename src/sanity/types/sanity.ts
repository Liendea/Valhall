import type { PortableTextBlock } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";
import type { WeekdayField } from "@/sanity/lib/weekdays";

export type SectionHeader = {
  title: string;
  subtitle?: string;
  // Sektionens id på sidan, utan "#". Saknas om redaktören inte satt något.
  anchor?: string | null;
};

// Menylänk/footerlänk. `href` räknas ut i GROQ (se linkHref i queries.ts)
// och är null om länken saknar mål, t.ex. en halvfärdig länk i Studio.
export type NavLink = {
  _key: string;
  label?: string | null;
  href?: string | null;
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

// Rad med knappar. Kan ligga i pageBuilder eller i aboutSection.content.
export type ButtonBlock = {
  _type: "buttonBlock";
  _key: string;
  buttons?: LinkButton[] | null;
};

export type AboutBlock = CardBlock | TextBlock | AccordionBlock | ButtonBlock;

// En punkt i aboutSection. Bilden har samma form som i karusellen.
export type AboutItem = {
  _key: string;
  title: string;
  body?: PortableTextBlock[] | null;
  image?: Omit<CarouselImage, "_key"> | null;
};

export interface AboutSection extends SectionHeader {
  _type: "aboutSection";
  _key: string;
  items?: AboutItem[] | null;
  cta?: LinkButton | null;
  // Äldre fält (blockbaserade layouten), används bara när `items` är tomt
  content?: AboutBlock[] | null;
  // Äldre fält, används bara som fallback när `content` är tomt
  cards?: Card[] | null;
}

export type Trainer = {
  _id: string;
  name: string;
  photo: SanityImageSource;
  bio?: string;
  // URL till filen i Sanitys CDN, se trainers[] i queries
  hoverVideoUrl?: string | null;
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
  memberType?: "adult" | "youth" | "child" | null;
};

export type PricingCard = {
  _key: string;
  featured?: boolean | null;
  // Saknas när buttonVariant är "none"
  buttonText?: string | null;
  buttonVariant: "simple" | "primary" | "none";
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
  description?: string;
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

export interface MembershipSection extends SectionHeader {
  _type: "membershipSection";
  _key: string;
}

export type CtaSection = {
  _type: "ctaSection";
  _key: string;
  eyebrow?: string | null;
  title: string;
  text?: string | null;
  button?: LinkButton | null;
  secondaryButton?: LinkButton | null;
  points?: string[] | null;
  showNextClass?: boolean | null;
  nextClassLabel?: string | null;
  nextClassLevels?: string[] | null;
  // Bara med när showNextClass är på (se pageBuilderProjection)
  schedule?: WeeklySchedule | null;
};

export type ClassTypeCard = {
  _id: string;
  name: string;
  level?: string | null;
  audience?: string | null;
  description?: string | null;
  image?: SanityImageSource | null;
};

export interface ClassTypesSection extends SectionHeader {
  _type: "classTypesSection";
  _key: string;
  priceTag?: string | null;
  cardButton?: LinkButton | null;
  classTypes: ClassTypeCard[] | null;
}

export type TrialStep = { _key: string; title: string; text?: string | null };
export type TrialQuestion = {
  _key: string;
  question: string;
  answer?: string | null;
};

export interface TrialSection extends SectionHeader {
  _type: "trialSection";
  _key: string;
  headline?: string | null;
  headlineAccent?: string | null;
  steps?: TrialStep[] | null;
  buttons?: LinkButton[] | null;
  faqTitle?: string | null;
  questions?: TrialQuestion[] | null;
  faqLink?: LinkButton | null;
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
  | MembershipSection
  | TextBlock
  | ButtonBlock
  | CtaSection
  | TrialSection
  | ClassTypesSection;

export type LinkButton = {
  // Saknas (null) när knappen är ett enskilt fält, t.ex. ctaSection.button
  _key?: string | null;
  label?: string | null;
  variant: "simple" | "primary";
  // Räknas ut i GROQ, se NavLink
  href?: string | null;
};

export type HomePage = {
  heroTitle: string;
  heroSubtitle?: string;
  heroImage?: unknown;
  heroButtons?: LinkButton[] | null;
  pageBuilder: PageSection[];
};

export type OpeningHoursRow = {
  _key: string;
  day?: string | null;
  hours?: string | null;
};

export type SocialLink = {
  _key: string;
  platform?: "Instagram" | "Facebook" | "TikTok" | null;
  url?: string | null;
};

export type SiteSettings = {
  siteName?: string | null;
  logo?: SanityImageSource | null;
  navLinks?: NavLink[] | null;
  navButton?: LinkButton | null;
  footerLinks?: NavLink[] | null;
  swishNumber?: string | null;
  openingHours?: OpeningHoursRow[] | null;
  socialLinks?: SocialLink[] | null;
  contactEmail?: string | null;
  contactPhone?: string | null;
  address?: string | null;
};

export type Page = {
  title: string;
  pageBuilder?: PageSection[] | null;
};

// En länk med text och mål — det som blir kvar efter filtrering av NavLink.
export type ResolvedLink = { _key: string; label: string; href: string };

export const isResolvedLink = (link: NavLink): link is ResolvedLink =>
  Boolean(link.label && link.href);
