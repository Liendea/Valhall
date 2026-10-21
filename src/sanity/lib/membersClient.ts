import { createClient } from "next-sanity";

import { apiVersion, membersDataset, projectId } from "../env";

// Server-klient för medlemsregistret. Token:n har skrivrättighet och får
// aldrig hamna i klientkoden — därför inget NEXT_PUBLIC_-prefix, och filen
// importeras bara från Server Actions/route handlers.
export const getMembersClient = () => {
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token)
    throw new Error("Missing environment variable: SANITY_WRITE_TOKEN");

  return createClient({
    projectId,
    dataset: membersDataset,
    apiVersion,
    token,
    useCdn: false,
  });
};
