import { type SchemaTypeDefinition } from "sanity";

import siteSettings from "./documents/siteSettings";
import homePage from "./documents/homePage";
import page from "./documents/page";
import trainer from "./documents/trainer";
import membershipProduct from "./documents/membershipProduct";
import classType from "./documents/classType";
import weeklySchedule from "./documents/weeklySchedule";

import accordionItem from "./objects/accordionItem";
import scheduleSession from "./objects/scheduleSession";
import extraSession from "./objects/extraSession";

import linkButton from "./objects/linkButton";
import navLink from "./objects/navLink";
import buttonBlock from "./objects/buttonBlock";
import card from "./objects/card";
import cardBlock from "./objects/cardBlock";
import accordionBlock from "./objects/accordionBlock";
import aboutItem from "./objects/aboutItem";
import textBlock from "./objects/textBlock";
import accordionSection from "./sections/accordionSection";
import aboutSection from "./sections/aboutSection";
import trainerSection from "./sections/trainerSection";
import pricingSection from "./sections/pricingSection";
import scheduleSection from "./sections/scheduleSection";
import membershipSection from "./sections/membershipSection";
import ctaSection from "./sections/ctaSection";
import trialSection from "./sections/trialSection";
import classTypesSection from "./sections/classTypesSection";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Documents
    siteSettings,
    homePage,
    page,
    trainer,
    membershipProduct,
    classType,
    weeklySchedule,
    // Objects (återanvändbara byggstenar inuti sektioner)
    accordionItem,
    scheduleSession,
    extraSession,
    textBlock,

    linkButton,
    navLink,
    buttonBlock,
    card,
    cardBlock,
    accordionBlock,
    aboutItem,
    // Sections (objects — bara använda inuti pageBuilder-arrayen, inte egna
    // toppnivådokument)
    accordionSection,
    aboutSection,
    trainerSection,
    pricingSection,
    scheduleSection,
    membershipSection,
    ctaSection,
    trialSection,
    classTypesSection,
  ],
};
