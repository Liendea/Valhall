import { type SchemaTypeDefinition } from "sanity";

import member from "./member";

// Schemat för medlemsregistret. Hålls separat från webbplatsens schema så
// att medlemmar aldrig kan skapas i det publika innehållsdatasetet.
export const membersSchema: { types: SchemaTypeDefinition[] } = {
  types: [member],
};
