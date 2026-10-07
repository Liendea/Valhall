import "@/styles/globals.scss";
import { Header } from "@/_sections/Header";
import { Footer } from "@/_sections/Footer";
import { SanityLive, sanityFetch } from "@/sanity/lib/live";
import { siteSettingsQuery } from "@/sanity/lib/queries";
import type { NavLink } from "@/sanity/types/sanity";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const { data } = await sanityFetch({ query: siteSettingsQuery });
  const settings = data as { navLinks?: NavLink[] | null } | null;
  const navLinks = (settings?.navLinks ?? []).filter(
    (link) => link.label && link.target,
  );

  return (
    <>
      <Header navLinks={navLinks} />
      {children}
      <Footer />
      <SanityLive />
    </>
  );
}
