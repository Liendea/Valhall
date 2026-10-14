import { sanityFetch } from "@/sanity/lib/live";
import { homePageQuery } from "@/sanity/lib/queries";
import type { HomePage } from "@/sanity/types/sanity";
import { Hero } from "@/_sections/Hero";
import { PageBuilder } from "@/_sections/PageBuilder";

export default async function Home() {
  const { data } = await sanityFetch({ query: homePageQuery });
  const homePage = data as HomePage;

  return (
    <main>
      <Hero data={homePage} />
      <PageBuilder sections={homePage.pageBuilder} />
    </main>
  );
}
