import { defineType } from "sanity";

import { sectionHeaderFields } from "./shared/sectionHeaderFields";

// Medlemsformuläret. Fälten i formuläret är fasta i koden (MembershipForm.tsx)
// — redaktören styr bara rubrik, underrubrik och ankare.
export default defineType({
  name: "membershipSection",
  title: "Membership Form Section",
  type: "object",
  fields: [...sectionHeaderFields],
  preview: {
    select: { title: "title" },
    prepare({ title }) {
      return {
        title: `Sektion - ${title || "untitled"}`,
        subtitle: "Medlemsformulär",
      };
    },
  },
});
