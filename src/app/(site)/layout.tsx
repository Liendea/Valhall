import "@/styles/globals.scss";
import { Header } from "@/_sections/Header";
import { Footer } from "@/_sections/Footer";
import { SanityLive } from "@/sanity/lib/live";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <SanityLive />
    </>
  );
}
