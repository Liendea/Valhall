"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import styles from "./ScrollCarousel.module.scss";

type ScrollCarouselProps = {
  // <li>-element. Listan renderas som <ul>.
  children: ReactNode;
  // Sektionens egen layout (t.ex. ett grid) som gäller från surfplatta och uppåt
  className?: string;
  // Tillgängligt namn på listan, t.ex. "Träningspass"
  label: string;
};

// Lista som är sektionens vanliga layout (grid) på större skärmar och en
// horisontell scroll-snap-karusell på mobil. Indikatorerna visas bara när
// innehållet faktiskt går att scrolla, alltså i praktiken bara på mobil.
export const ScrollCarousel = ({
  children,
  className,
  label,
}: ScrollCarouselProps) => {
  const trackRef = useRef<HTMLUListElement>(null);
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(0);
  const [scrollable, setScrollable] = useState(false);

  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const items = Array.from(track.children) as HTMLElement[];
    const maxScroll = track.scrollWidth - track.clientWidth;
    setCount(items.length);
    setScrollable(maxScroll > 1);

    // Sista kortet kan inte snappa mot vänsterkanten (det finns inget att
    // scrolla förbi), så vid slutet räknas det som aktivt.
    if (track.scrollLeft >= maxScroll - 1) {
      setActive(items.length - 1);
      return;
    }

    // Annars: det kort vars vänsterkant ligger närmast snap-punkten
    let closest = 0;
    let minDistance = Infinity;
    items.forEach((item, i) => {
      const distance = Math.abs(
        item.offsetLeft - track.offsetLeft - track.scrollLeft,
      );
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
    <div className={styles.carousel}>
      <ul
        ref={trackRef}
        className={`${styles.track} ${className ?? ""}`}
        aria-label={label}
        // En scrollbar yta ska gå att nå och scrolla med tangentbordet
        tabIndex={scrollable ? 0 : undefined}
      >
        {children}
      </ul>

      {scrollable && count > 1 && (
        // Rent visuellt: korten nås fortfarande med svep och tab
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
