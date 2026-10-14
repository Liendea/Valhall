import "@/styles/globals.scss";
import { Header } from "@/_sections/Header";
import { Footer } from "@/_sections/Footer";
import { CursorGlow } from "@/_components/CursorGlow/CursorGlow";
import { SanityLive, sanityFetch } from "@/sanity/lib/live";
import { siteSettingsQuery } from "@/sanity/lib/queries";
import { isResolvedLink, type SiteSettings } from "@/sanity/types/sanity";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const { data } = await sanityFetch({ query: siteSettingsQuery });
  const settings = data as SiteSettings | null;
  const navLinks = (settings?.navLinks ?? []).filter(isResolvedLink);

  return (
    <>
      <Header navLinks={navLinks} />
      {children}
      <Footer settings={settings} />
      <SanityLive />
      <CursorGlow />
    </>
  );
}
