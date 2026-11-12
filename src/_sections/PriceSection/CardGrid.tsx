"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import styles from "./PriceSection.module.scss";

export const CardGrid = ({ children }: { children: ReactNode }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    const maxScroll = track.scrollWidth - track.clientWidth;
    setCount(cards.length);
    setScrollable(maxScroll > 1);

    // Sista kortet kan inte snappa mot vänsterkanten (det finns inget
    // efter det att scrolla förbi), så vid slutet räknas det som aktivt.
    if (track.scrollLeft >= maxScroll - 1) {
      setActive(cards.length - 1);
      return;
    }

    // Annars: det kort vars vänsterkant ligger närmast snap-punkten.
    const snapPoint =
      track.scrollLeft +
      parseFloat(getComputedStyle(track).scrollPaddingLeft || "0");
    let closest = 0;
    let minDistance = Infinity;
    cards.forEach((card, i) => {
      const distance = Math.abs(card.offsetLeft - track.offsetLeft - snapPoint);
      if (distance < minDistance) {
        minDistance = distance;
        closest = i;
      }
    });
    setActive(closest);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  return (
    <div className={styles.cardGrid}>
      <div ref={trackRef} className={styles.CardSection}>
        {children}
      </div>
      {scrollable && count > 1 && (
        // Rent visuellt — korten går fortfarande att nå med svep och tab.
        <div className={styles.indicator} aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <span
              key={i}
              className={styles.indicatorItem}
              data-active={i === active}
            />
          ))}
        </div>
      )}
    </div>
  );
};
