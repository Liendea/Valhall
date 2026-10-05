import type {StructureResolver} from 'sanity/structure'

// Dokumenttyper som bara ska finnas i ett exemplar. Visas som en fast
// länk överst i stället för en lista, och kan inte skapas/dupliceras/tas
// bort (se sanity.config.ts).
export const SINGLETONS = new Set(['weeklySchedule'])

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem()
        .title('Schema')
        .id('weeklySchedule')
        .child(S.document().schemaType('weeklySchedule').documentId('weeklySchedule')),
      S.divider(),
      ...S.documentTypeListItems().filter((item) => !SINGLETONS.has(item.getId() ?? '')),
    ])
