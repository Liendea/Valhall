"use client";

/**
 * This configuration is used to for the Sanity Studio that’s mounted on the `/app/studio/[[...tool]]/page.tsx` route
 */

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

// Go to https://www.sanity.io/docs/api-versioning to learn how API versioning works
import { apiVersion, dataset, membersDataset, projectId } from "./env";
import { schema } from "./schemaTypes";
import { membersSchema } from "./schemaTypes/members";
import { SINGLETONS, structure } from "./structure";

const SINGLETON_ACTIONS = new Set(["publish", "discardChanges", "restore"]);

// Två workspaces: webbplatsens innehåll och
// medlemsregistret (privat dataset). Byt mellan dem uppe till vänster i Studio.
export default defineConfig([
  {
    name: "webb",
    title: "Webb",
    basePath: "/studio/webb",
    projectId,
    dataset,
    // Add and edit the content schema in the './sanity/schemaTypes' folder
    schema: {
      types: schema.types,
      // Dölj singletons från "Create new"-menyn
      templates: (templates) =>
        templates.filter(({ schemaType }) => !SINGLETONS.has(schemaType)),
    },
    document: {
      // Singletons ska inte kunna dupliceras eller tas bort
      actions: (actions, { schemaType }) =>
        SINGLETONS.has(schemaType)
          ? actions.filter(
              ({ action }) => action && SINGLETON_ACTIONS.has(action),
            )
          : actions,
    },
    plugins: [
      structureTool({ structure }),
      // Vision is for querying with GROQ from inside the Studio
      // https://www.sanity.io/docs/the-vision-plugin
      visionTool({ defaultApiVersion: apiVersion }),
    ],
  },
  {
    name: "members",
    title: "Medlemsregister",
    basePath: "/studio/medlemmar",
    projectId,
    dataset: membersDataset,
    schema: membersSchema,
    plugins: [
      structureTool({
        structure: (S) =>
          S.list()
            .title("Medlemsregister")
            .items([
              S.listItem()
                .title("Aktiva")
                .child(
                  S.documentList()
                    .title("Aktiva medlemmar")
                    .filter('_type == "member" && status == "active"'),
                ),
              S.listItem()
                .title("Väntar på betalning")
                .child(
                  S.documentList()
                    .title("Väntar på betalning")
                    .filter('_type == "member" && status == "pending"'),
                ),
              S.listItem()
                .title("Uppsagda / avslutade")
                .child(
                  S.documentList()
                    .title("Uppsagda / avslutade")
                    .filter(
                      '_type == "member" && status in ["cancelling", "cancelled"]',
                    ),
                ),
              S.divider(),
              S.documentTypeListItem("member").title("Alla medlemmar"),
            ]),
      }),
    ],
  },
]);
