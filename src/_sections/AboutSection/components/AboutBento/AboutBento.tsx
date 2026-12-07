"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import type { PortableTextBlock } from "next-sanity";
import { RichText } from "@/_components/RichText";
import { urlFor } from "@/sanity/lib/image";
import { sanityLoader } from "@/sanity/lib/imageLoader";
import type { AboutItem } from "@/sanity/types/sanity";
import styles from "./AboutBento.module.scss";

// Om föreningen som bento: ett bildspel i mitten och en ruta per punkt runt
// om. All text syns direkt — längre texter visar första stycket och fäller
// ut resten med "Läs mer". Texten roterar aldrig, bara bilderna.

type AboutBentoProps = {
  items: AboutItem[];
  // Unikt per sektion, så att id:n inte krockar om sektionen finns två gånger
  id: string;
};

const SLIDE_MS = 6000;
const IMAGE_SIZE = 1000;

const hasImage = (item: AboutItem) => Boolean(item.image?.asset?._ref);

// Listor (t.ex. föreningsfakta) visas alltid hela — en halv lista är
// värdelös. Övriga texter: första stycket direkt (kortat till fyra rader i
// stängt läge), resten bakom "Läs mer".
const splitBody = (body: PortableTextBlock[] = []) => {
  const isList =
    body.length > 0 && body.every((b) => "listItem" in b && b.listItem);
  if (isList) return { teaser: body, rest: [], clamp: false };
  return { teaser: body.slice(0, 1), rest: body.slice(1), clamp: true };
};

export const AboutBento = ({ items, id }: AboutBentoProps) => {
  const slides = items.filter(hasImage);

  return (
    <div className={styles.bento}>
      <Slideshow slides={slides} />
      <ol className={styles.tiles}>
        {items.map((item, i) => (
          <Tile
            key={item._key}
            item={item}
            index={i}
            panelId={`${id}-more-${i}`}
          />
        ))}
      </ol>
    </div>
  );
};

const Tile = ({
  item,
  index,
  panelId,
}: {
  item: AboutItem;
  index: number;
  panelId: string;
}) => {
  const [open, setOpen] = useState(false);
  const { teaser, rest, clamp } = splitBody(item.body ?? []);
  // Mäts i DOM:en: "Läs mer" bara om första stycket faktiskt kortas
  const teaserRef = useRef<HTMLDivElement>(null);
  const [cut, setCut] = useState(false);

  useLayoutEffect(() => {
    const el = teaserRef.current;
    if (!el || !clamp) return;
    const measure = () => {
      if (!open) setCut(el.scrollHeight > el.clientHeight + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [clamp, open]);

  const expandable = rest.length > 0 || cut;

  return (
    <li className={`${styles.tile} ${open ? styles.open : ""}`}>
      <span className={styles.number} aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className={styles.title}>{item.title}</h3>
      <div className={styles.body}>
        <div
          ref={teaserRef}
          className={clamp && !open ? styles.clamped : undefined}
        >
          <RichText value={teaser} />
        </div>
        {rest.length > 0 && (
          <div id={panelId} hidden={!open}>
            <RichText value={rest} />
          </div>
        )}
      </div>
      {expandable && (
        <button
          type="button"
          className={styles.more}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "Visa mindre" : "Läs mer"}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      )}
    </li>
  );
};

// Långsam övertoning mellan bilderna. Pausar vid hover/fokus och står
// still helt med prefers-reduced-motion. Dekorativ (aria-hidden) — bilderna
// illustrerar, texten finns i rutorna.
const Slideshow = ({ slides }: { slides: AboutItem[] }) => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setCurrent((c) => (c + 1) % slides.length),
      SLIDE_MS,
    );
    return () => window.clearInterval(timer);
  }, [slides.length, paused]);

  return (
    <div
      className={styles.slideshow}
      aria-hidden="true"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((item, i) => (
        <Image
          key={item._key}
          className={`${styles.slide} ${i === current ? styles.visible : ""}`}
          loader={sanityLoader}
          src={urlFor(item.image!)
            .width(IMAGE_SIZE)
            .height(IMAGE_SIZE)
            .fit("crop")
            .url()}
          alt=""
          fill
          sizes="(max-width: 1060px) 100vw, 50vw"
        />
      ))}
      <span className={styles.shade} />
      <span className={styles.emblem} />
      <span className={styles.motto}>Glädje · Mod · Respekt</span>
    </div>
  );
};
