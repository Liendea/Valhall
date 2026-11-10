"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.scss";

// Bakgrundsvideo i heron. Två filer: 16:9 för desktop och 9:16 för stående
// mobil, så att `object-fit: cover` inte beskär bort det mesta av bilden.
// Klientkomponent bara för att kunna pausa videon när användaren valt
// reducerad rörelse — då visas första bildrutan (postern) som stillbild.
//
// TEMPORÄRT: stockklipp tills klubben filmat eget material.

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
      poster="/video/hero-desktop-poster.jpg"
      aria-hidden="true"
    >
      <source
        src="/video/hero-mobile.mp4"
        media="(max-width: 768px) and (orientation: portrait)"
        type="video/mp4"
      />
      <source src="/video/hero-desktop.mp4" type="video/mp4" />
    </video>
  );
};
