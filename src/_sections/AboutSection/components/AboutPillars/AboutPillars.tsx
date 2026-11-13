"use client";

import { useState } from "react";
import Image from "next/image";
import { RichText } from "@/_components/RichText";
import { urlFor } from "@/sanity/lib/image";
import { sanityLoader } from "@/sanity/lib/imageLoader";
import type { AboutItem } from "@/sanity/types/sanity";
import styles from "./AboutPillars.module.scss";

// Klientkomponent eftersom vald punkt styr bilden i en annan kolumn.

type AboutPillarsProps = {
  items: AboutItem[];
  // Unikt per sektion, så att id:n inte krockar om sektionen finns två gånger
  id: string;
};

// Anger proportionen (måste matcha aspect-ratio i scss-filen). Den faktiska
// bredden väljs av next/image utifrån `sizes`, se sanityLoader.
const DESKTOP_SIZE = 1000;
const MOBILE_WIDTH = 900;
const MOBILE_HEIGHT = 675;

// Samma brytpunkt som mixinen `mobile`
const MOBILE_QUERY = "(max-width: 768px)";

const hasImage = (item: AboutItem) => Boolean(item.image?.asset?._ref);

export const AboutPillars = ({ items, id }: AboutPillarsProps) => {
  // null = alla stängda (bara möjligt på mobil)
  const [active, setActive] = useState<number | null>(0);
  // Bilden på desktop visar senast valda punkt, även om den stängts på mobil
  const shown = active ?? 0;

  const select = (index: number) => {
    const isMobile = window.matchMedia(MOBILE_QUERY).matches;
    setActive(isMobile && index === active ? null : index);
  };

  if (items.length === 0) return null;

  return (
    <div className={styles.pillars}>
      {/* Dekorativ på desktop: samma bild finns med alt-text i panelen */}
      <div className={styles.media} aria-hidden="true">
        <div className={styles.mediaInner}>
          {items.map((item, i) =>
            hasImage(item) ? (
              <Image
                key={item._key}
                className={`${styles.mediaImage} ${i === shown ? styles.visible : ""}`}
                loader={sanityLoader}
                src={urlFor(item.image!)
                  .width(DESKTOP_SIZE)
                  .height(DESKTOP_SIZE)
                  .fit("crop")
                  .url()}
                alt=""
                fill
                sizes="(max-width: 768px) 1px, 45vw"
              />
            ) : null,
          )}
        </div>
      </div>

      <ol className={styles.list}>
        {items.map((item, i) => {
          const isActive = i === active;
          const panelId = `${id}-panel-${i}`;
          return (
            <li key={item._key} className={styles.item}>
              <h3 className={styles.heading}>
                <button
                  type="button"
                  className={`${styles.trigger} ${isActive ? styles.active : ""}`}
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  onClick={() => select(i)}
                >
                  <span className={styles.number} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.title}>{item.title}</span>
                </button>
              </h3>

              <div id={panelId} className={styles.panel} hidden={!isActive}>
                {hasImage(item) && (
                  <div className={styles.panelImage}>
                    <Image
                      loader={sanityLoader}
                      src={urlFor(item.image!)
                        .width(MOBILE_WIDTH)
                        .height(MOBILE_HEIGHT)
                        .fit("crop")
                        .url()}
                      alt={item.image?.alt ?? ""}
                      fill
                      sizes="100vw"
                    />
                  </div>
                )}
                <div className={styles.body}>
                  <RichText value={item.body} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
