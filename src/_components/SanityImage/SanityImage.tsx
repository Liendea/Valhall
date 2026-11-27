"use client";

import Image, { type ImageProps } from "next/image";
import { sanityLoader } from "@/sanity/lib/imageLoader";

// next/image med Sanitys loader. Loadern är en funktion och kan inte skickas
// som prop från en serverkomponent — därför sitter den här, i en
// klientkomponent, så att serverkomponenter kan rendera Sanity-bilder.
export const SanityImage = (props: Omit<ImageProps, "loader">) => (
  // alt skickas med i props
  // eslint-disable-next-line jsx-a11y/alt-text
  <Image {...props} loader={sanityLoader} />
);
