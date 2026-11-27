"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.scss";

// Bakgrundsvideo i heron. Två filer: 16:9 för desktop och 9:16 för stående
// mobil, så att `object-fit: cover` inte beskär bort det mesta av bilden.
// Klientkomponent bara för att kunna pausa videon när användaren valt
// reducerad rörelse — då visas första bildrutan (postern) som stillbild.
//
// Klubbens eget material (WhatsApp-klipp, stående 478×850). Desktop är en
// triptyk av tre stående klipp i stället för ett beskuret 16:9-klipp, som
// hade krävt ~4x uppskalning. De gamla stockfilerna (hero-desktop/-mobile)
// ligger kvar i /public/video tills vidare.

export const HeroVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = () => {
      if (query.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  return (
    <video
      ref={videoRef}
      className={styles.video}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster="/video/hero-club-desktop-poster.jpg"
      aria-hidden="true"
    >
      <source
        src="/video/hero-club-mobile.mp4"
        media="(max-width: 768px) and (orientation: portrait)"
        type="video/mp4"
      />
      <source src="/video/hero-club-desktop.mp4" type="video/mp4" />
    </video>
  );
};
