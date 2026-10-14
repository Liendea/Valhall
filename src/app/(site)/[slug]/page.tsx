import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageBuilder } from "@/_sections/PageBuilder";
import { sanityFetch } from "@/sanity/lib/live";
import { pageBySlugQuery } from "@/sanity/lib/queries";
import type { Page } from "@/sanity/types/sanity";
import styles from "./page.module.scss";

// Renderar sidor skapade i Studio (dokumenttypen "page") på /slug.
// Routes med en egen mapp (t.ex. /studio, och senare /betala och /shop)
// matchas före den här, så de krockar aldrig.

type Props = { params: Promise<{ slug: string }> };

async function getPage(slug: string) {
  const { data } = await sanityFetch({
    query: pageBySlugQuery,
    params: { slug },
  });
  return data as Page | null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage((await params).slug);
  return { title: page?.title ?? "Sidan hittades inte" };
}

export default async function SanityPage({ params }: Props) {
  const page = await getPage((await params).slug);
  // Okänd adress → riktig 404 i stället för en tom sida
  if (!page) notFound();

  return (
    <main>
      <header className={styles.header} />
      <PageBuilder sections={page.pageBuilder} />
    </main>
  );
}
