"use client";

import { TrainerItem } from "./Trainer/Trainer";
import { SectionHeader } from "@/_components/SectionHeader";
import type { Trainer } from "@/sanity/types/sanity";
import styles from "./TrainerSection.module.scss";
import { useEffect, useRef, useState } from "react";
import { ArrowIcon_down } from "@/_components/Icons/ArrowIcon-down";
import { ArrowIcon_up } from "@/_components/Icons/ArrowIcon-up";
// Ren layout-wrapper, samma mönster som CardSection. Används för allt
// Trainer-innehåll från Sanity
type TrainerSectionProps = {
  title: string;
  subtitle?: string;
  anchor?: string | null;
  items: Trainer[];
};

export const TrainerSection = ({
  title,
  subtitle,
  anchor,
  items,
}: TrainerSectionProps) => {
  const [isOpen, setIsOpen] = useState(false);
  // Fler än en rad kort? Startar som true så att sektionen inte hoppar ihop
  // efter första mätningen när det finns många tränare.
  const [hasMore, setHasMore] = useState(true);
  const listRef = useRef<HTMLDivElement>(null);

  // Antalet kolumner skiftar per brytpunkt (5/4/2, karusell på mobil), så
  // raderna räknas i DOM:en: ligger sista kortet lägre än första finns det
  // mer än en rad.
  useEffect(() => {
    const track = listRef.current?.querySelector("ul");
    if (!track) return;

    const measure = () => {
      const cards = track.children;
      const first = cards[0] as HTMLElement | undefined;
      const last = cards[cards.length - 1] as HTMLElement | undefined;
      setHasMore(!!first && !!last && last.offsetTop > first.offsetTop);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [items.length]);

  return (
    <section
      className={`${styles.trainerSection} ${isOpen ? styles.open : ""} ${hasMore ? "" : styles.single}`}
    >
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />

      {/* display: contents — finns bara för att kunna mäta raderna */}
      <div ref={listRef} className={styles.list}>
        <TrainerItem items={items} />
      </div>

      {hasMore && (
        <button
          type="button"
          className={styles.button}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? (
            <>
              Visa färre <ArrowIcon_up />
            </>
          ) : (
            <>
              Visa mer <ArrowIcon_down />
            </>
          )}
        </button>
      )}
    </section>
  );
};
