"use client";

import { useRef } from "react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { sanityLoader } from "@/sanity/lib/imageLoader";
import type { Trainer } from "@/sanity/types/sanity";
import styles from "./Trainer.module.scss";
import { TrainerVideo } from "./TrainerVideo";
import { ScrollCarousel } from "@/_components/ScrollCarousel/ScrollCarousel";

const FALLBACK_IMAGE = "/logos/Logo_small.svg";

type TrainerProps = {
  items: Trainer[];
};

// Tränarkort: stor porträttbild överst, namn och grupper under.
// Klientkomponent: sanityLoader skickas som prop, och kortet behöver en ref
// för hover-videon.
export const TrainerItem = ({ items }: TrainerProps) => {
  return (
    // Grid på surfplatta och desktop, karusell på mobil
    <ScrollCarousel className={styles.grid} label="Tränare">
      {items.map((trainer) => (
        <TrainerCard key={trainer._id} trainer={trainer} />
      ))}
    </ScrollCarousel>
  );
};

const TrainerCard = ({ trainer }: { trainer: Trainer }) => {
  const cardRef = useRef<HTMLLIElement>(null);

  return (
    <li ref={cardRef} className={styles.trainer}>
      <div className={styles.trainerImg}>
        {trainer.photo ? (
          <Image
            loader={sanityLoader}
            // 3:4 — loadern skalar till rätt bredd per skärm
            src={urlFor(trainer.photo).width(600).height(800).fit("crop").url()}
            // Namnet står direkt under bilden
            alt=""
            width={600}
            height={800}
            sizes="(max-width: 768px) 100vw, (max-width: 1060px) 50vw, 400px"
          />
        ) : (
          <Image
            src={FALLBACK_IMAGE}
            alt=""
            width={300}
            height={400}
            className={styles.placeholder}
            unoptimized
          />
        )}
        {trainer.hoverVideoUrl && (
          <TrainerVideo src={trainer.hoverVideoUrl} cardRef={cardRef} />
        )}
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{trainer.name}</h3>
        {!!trainer.classes?.length && (
          <ul
            className={styles.classes}
            aria-label={`Grupper som ${trainer.name} tränar`}
          >
            {trainer.classes.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
};
