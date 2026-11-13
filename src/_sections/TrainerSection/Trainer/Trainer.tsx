import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { sanityLoader } from "@/sanity/lib/imageLoader";
import type { Trainer } from "@/sanity/types/sanity";
import styles from "./Trainer.module.scss";

const FALLBACK_IMAGE = "/logos/Logo_small.svg";

type TrainerProps = {
  items: Trainer[];
};

export const TrainerItem = ({ items }: TrainerProps) => {
  return (
    <>
      {items.map((trainer) => (
        <div key={trainer._id} className={styles.trainer}>
          {/* Namn och egenskap */}
          <div className={styles.trainerName}>
            <h4>{trainer.name}</h4>
            <div className={styles.flexRow}>
              <Image src="/icons/Star.svg" alt="" width={15} height={15} />
              <p>{trainer.bio}</p>
            </div>
          </div>

          <div className={styles.body}>
            {/* Specs */}

            {!!trainer.classes?.length && (
              <ul className={styles.classes}>
                {trainer.classes.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            )}

            {/* Bild */}
            <div className={styles.trainerImg}>
              {trainer.photo ? (
                <Image
                  loader={sanityLoader}
                  // 3:4 — loadern skalar till rätt bredd per skärm
                  src={urlFor(trainer.photo).width(600).height(800).fit("crop").url()}
                  alt={trainer.name}
                  width={600}
                  height={800}
                  // .trainerImg har max-width: 350px
                  sizes="(max-width: 400px) 100vw, 350px"
                />
              ) : (
                // Reservbild när tränaren saknar foto i Sanity. Tom alt:
                // loggan säger inget om personen, namnet står redan i <h3>.
                <Image
                  src={FALLBACK_IMAGE}
                  alt=""
                  width={300}
                  height={400}
                  className={styles.placeholder}
                  unoptimized
                />
              )}
            </div>
          </div>
        </div>
      ))}
    </>
  );
};
