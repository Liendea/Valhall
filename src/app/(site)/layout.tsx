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
  // Knappen visas bara när den har både text och ett giltigt mål
  const navButton =
    settings?.navButton?.label && settings.navButton.href
      ? settings.navButton
      : null;

  return (
    <>
      <Header navLinks={navLinks} navButton={navButton} />
      {children}
      <Footer settings={settings} />
      <SanityLive />
      <CursorGlow />
    </>
  );
}
