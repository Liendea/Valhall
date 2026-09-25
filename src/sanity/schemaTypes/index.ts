import { type SchemaTypeDefinition } from 'sanity'

import siteSettings from './documents/siteSettings'
import homePage from './documents/homePage'
import trainer from './documents/trainer'
import membershipProduct from './documents/membershipProduct'
import scheduleClass from './documents/scheduleClass'

import accordionItem from './objects/accordionItem'

import accordionSection from './sections/accordionSection'
import aboutSection from './sections/aboutSection'
import trainerSection from './sections/trainerSection'
import pricingSection from './sections/pricingSection'
import scheduleSection from './sections/scheduleSection'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Documents
    siteSettings,
    homePage,
    trainer,
    membershipProduct,
    scheduleClass,
    // Objects (återanvändbara byggstenar inuti sektioner)
    accordionItem,
    // Sections (objects — bara använda inuti pageBuilder-arrayen, inte egna
    // toppnivådokument)
    accordionSection,
    aboutSection,
    trainerSection,
    pricingSection,
    scheduleSection,
  ],
}
