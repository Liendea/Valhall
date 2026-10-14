import type {StructureBuilder, StructureResolver} from 'sanity/structure'

// Dokumenttyper som bara ska finnas i ett exemplar. Öppnas direkt i
// formuläret i stället för en lista, och kan inte skapas/dupliceras/tas
// bort (se sanity.config.ts).
export const SINGLETONS = new Set(['homePage', 'siteSettings', 'weeklySchedule'])

// Singletons pekar på ett dokument med fast id (= typnamnet), så att
// `*[_type == "x"][0]` alltid träffar samma dokument.
const singleton = (S: StructureBuilder, type: string, title: string) =>
  S.listItem()
    .title(title)
    .id(type)
    .child(S.document().schemaType(type).documentId(type))

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      // Webbplats
      singleton(S, 'homePage', 'Startsida'),
      singleton(S, 'siteSettings', 'Inställningar'),
      S.documentTypeListItem('page').title('Sidor'),

      S.divider(),

      // Verksamhet
      singleton(S, 'weeklySchedule', 'Schema'),
      S.documentTypeListItem('classType').title('Träningspass'),
      S.documentTypeListItem('trainer').title('Tränare'),
      S.documentTypeListItem('membershipProduct').title('Medlemskap'),
    ])
