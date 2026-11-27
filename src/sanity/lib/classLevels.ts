// Nivåerna ett träningspass kan ha. Delas av classType (där nivån sätts) och
// ctaSection (som filtrerar fram "nästa nybörjarpass" på nivå).
export const CLASS_LEVELS = [
  "Alla",
  "Nybörjare",
  "Fortsättning",
  "Barn",
  "Elit",
  "Sparring",
] as const;

// Pass med de här nivåerna passar den som är ny. Används för "Passar
// nybörjare" i Hitta ditt pass och som förval för CTA:ns kort med nästa pass.
export const BEGINNER_LEVELS: string[] = ["Nybörjare", "Alla"];
