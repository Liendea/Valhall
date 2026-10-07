"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import type { ImageCarousel as ImageCarouselData } from "@/sanity/types/sanity";
import styles from "./ImageCarousel.module.scss";

type ImageCarouselProps = {
  data: ImageCarouselData;
};

// Alla bilder hämtas beskurna till samma mått (4:3) från Sanity, med
// hänsyn till hotspoten. Måste matcha aspect-ratio i scss-filen.
const WIDTH = 960;
const HEIGHT = 720;

export const ImageCarousel = ({ data }: ImageCarouselProps) => {
  // Bilder utan uppladdad fil kan finnas i ett halvfärdigt utkast
  const images = (data.images ?? []).filter((image) => image.asset?._ref);

  const trackRef = useRef<HTMLUListElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  // Knapparna stängs av i ändarna, och båda om allt får plats utan scroll.
  const updateControls = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    setCanPrev(track.scrollLeft > 1);
    setCanNext(track.scrollLeft < maxScroll - 1);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    updateControls();
    track.addEventListener("scroll", updateControls, { passive: true });
    window.addEventListener("resize", updateControls);
    return () => {
      track.removeEventListener("scroll", updateControls);
      window.removeEventListener("resize", updateControls);
    };
  }, [updateControls, images.length]);

  // Flyttar en bild i taget; snap i CSS sköter exakt placering.
  const scrollByOne = (direction: 1 | -1) => {
    const track = trackRef.current;
    const slide = track?.querySelector("li");
    if (!track || !slide) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    track.scrollBy({
      left: direction * (slide.getBoundingClientRect().width + gap),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  if (images.length === 0) return null;

  return (
    <section
      className={styles.carousel}
      aria-roledescription="karusell"
      aria-label="Bilder"
    >
      {/* tabIndex gör att listan kan scrollas med piltangenterna */}
      <ul ref={trackRef} className={styles.track} tabIndex={0}>
        {images.map((image) => (
          <li key={image._key} className={styles.slide}>
            <Image
              className={styles.image}
              src={urlFor(image)
                .width(WIDTH)
                .height(HEIGHT)
                .fit("crop")
                .auto("format")
                .url()}
              alt={image.alt ?? ""}
              width={WIDTH}
              height={HEIGHT}
              sizes="(max-width: 768px) 85vw, (max-width: 1060px) 50vw, 33vw"
            />
          </li>
        ))}
      </ul>
      {(canPrev || canNext) && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.control}
            aria-label="Föregående bild"
            disabled={!canPrev}
            onClick={() => scrollByOne(-1)}
          >
            ←
          </button>
          <button
            type="button"
            className={styles.control}
            aria-label="Nästa bild"
            disabled={!canNext}
            onClick={() => scrollByOne(1)}
          >
            →
          </button>
        </div>
      )}
    </section>
  );
};
