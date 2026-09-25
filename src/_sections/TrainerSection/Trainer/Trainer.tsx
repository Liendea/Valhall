import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import type { Trainer } from "@/sanity/types/sanity";
import styles from "./Trainer.module.scss";

const FALLBACK_IMAGE = "/images/backupImage.png";

type TrainerProps = {
  items: Trainer[];
};

export const TrainerItem = ({ items }: TrainerProps) => {
  return (
    <>
      {items.map((trainer, index) => (
        <div key={trainer._id} className={styles.trainer}>
          {/* Nummer och Namn */}
          <div className={styles.trainerName}>
            <h5 className={styles.index}>0{index + 1}</h5>
            <h5>{trainer.name}</h5>
            <div className={styles.flexRow}>
              <Image src="/icons/Star.svg" alt="Star" width={15} height={15} />
              <p>{trainer.bio}</p>
            </div>
          </div>

          <div className={styles.flexRow}>
            {/* Specs */}

            {!!trainer.classes?.length && (
              <>
                <ul className={styles.classes}>
                  {trainer.classes.map((s, i) => (
                    <>
                      <li key={s}>- {s}</li>
                    </>
                  ))}
                </ul>
              </>
            )}

            {/* Bild */}
            <div className={styles.trainerImg}>
              {trainer.photo ? (
                <Image
                  src={urlFor(trainer.photo).width(600).height(800).url()}
                  alt={trainer.name}
                  width={600}
                  height={800}
                />
              ) : (
                // Reservbild när tränaren saknar foto i Sanity. Tom alt:
                // loggan säger inget om personen, namnet står redan i <h3>.
                <Image
                  src={FALLBACK_IMAGE}
                  alt=""
                  width={600}
                  height={800}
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
