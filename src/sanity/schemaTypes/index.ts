import { type SchemaTypeDefinition } from 'sanity'

import siteSettings from './documents/siteSettings'
import homePage from './documents/homePage'
import trainer from './documents/trainer'
import membershipProduct from './documents/membershipProduct'
import classType from './documents/classType'
import weeklySchedule from './documents/weeklySchedule'

import accordionItem from './objects/accordionItem'
import scheduleSession from './objects/scheduleSession'
import extraSession from './objects/extraSession'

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
    classType,
    weeklySchedule,
    // Objects (återanvändbara byggstenar inuti sektioner)
    accordionItem,
    scheduleSession,
    extraSession,
    // Sections (objects — bara använda inuti pageBuilder-arrayen, inte egna
    // toppnivådokument)
    accordionSection,
    aboutSection,
    trainerSection,
    pricingSection,
    scheduleSection,
  ],
}
