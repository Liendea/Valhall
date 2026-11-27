"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Trainer.module.scss";

// Hover-video ovanpå tränarens stillbild. Spelas bara på enheter med riktig
// hover och utan reducerad rörelse — annars syns stillbilden som vanligt.
// preload="none": inget laddas förrän någon faktiskt hovrar.
type TrainerVideoProps = {
  src: string;
  // Kortet som triggar (hela kortet, inte bara bilden)
  cardRef: React.RefObject<HTMLLIElement | null>;
};

export const TrainerVideo = ({ src, cardRef }: TrainerVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video) return;

    const canHover = window.matchMedia("(hover: hover)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const start = () => {
      if (!canHover.matches || reduced.matches) return;
      video.currentTime = 0;
      video
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    };
    const stop = () => {
      video.pause();
      setPlaying(false);
    };

    card.addEventListener("mouseenter", start);
    card.addEventListener("mouseleave", stop);
    return () => {
      card.removeEventListener("mouseenter", start);
      card.removeEventListener("mouseleave", stop);
    };
  }, [cardRef]);

  return (
    <video
      ref={videoRef}
      className={styles.video}
      data-playing={playing}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
};
