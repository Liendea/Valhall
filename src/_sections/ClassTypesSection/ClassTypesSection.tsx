import { Button } from "@/_components/Button/Button";
import { SanityImage } from "@/_components/SanityImage/SanityImage";
import { SectionHeader } from "@/_components/SectionHeader/SectionHeader";
import { BEGINNER_LEVELS } from "@/sanity/lib/classLevels";
import { urlFor } from "@/sanity/lib/image";
import type { ClassTypesSection as ClassTypesSectionData } from "@/sanity/types/sanity";
import { ScrollCarousel } from "@/_components/ScrollCarousel/ScrollCarousel";
import styles from "./ClassTypesSection.module.scss";

type ClassTypesSectionProps = Omit<ClassTypesSectionData, "_type" | "_key">;

export const ClassTypesSection = ({
  title,
  subtitle,
  anchor,
  priceTag,
  cardButton,
  classTypes,
}: ClassTypesSectionProps) => {
  if (!classTypes?.length) return null;
  const hasButton = Boolean(cardButton?.label && cardButton.href);

  return (
    <section className={styles.classTypesSection}>
      <div className={styles.header}>
        <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />
        {priceTag && <span className={styles.priceTag}>{priceTag}</span>}
      </div>

      <ScrollCarousel className={styles.grid} label="Träningspass">
        {classTypes.map((classType) => {
          const forBeginners = BEGINNER_LEVELS.includes(classType.level ?? "");
          const eyebrow = classType.audience || classType.level;

          return (
            <li
              key={classType._id}
              className={`${styles.card} ${forBeginners ? styles.beginner : ""}`}
            >
              {/* Bilden bär namnet — samma bildkort som tränarna, utan ram.
                  Saknas bild får ytan en mörk bakgrund och namnet syns ändå. */}
              <div className={styles.media}>
                {classType.image && (
                  <SanityImage
                    // 4:5 med hotspot — ladda upp stående bilder i Sanity
                    src={urlFor(classType.image)
                      .width(640)
                      .height(800)
                      .fit("crop")
                      .url()}
                    // Rubriken på kortet säger redan vilket pass det är
                    alt=""
                    width={640}
                    height={800}
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                )}
                {forBeginners && (
                  <span className={styles.badge}>Passar nybörjare</span>
                )}
                <div className={styles.overlay}>
                  {eyebrow && (
                    <div className={styles.meta}>
                      <span className={styles.eyebrow}>{eyebrow}</span>
                    </div>
                  )}
                  <h3 className={styles.name}>{classType.name}</h3>
                  {classType.description && (
                    <p className={styles.description}>
                      {classType.description}
                    </p>
                  )}
                </div>
              </div>
              <div className={styles.body}>
                {hasButton && (
                  <div className={styles.button}>
                    <Button
                      text={cardButton!.label!}
                      href={cardButton!.href!}
                      // Nybörjarpassen är dit de flesta nya ska — fylld knapp
                      variant={forBeginners ? "solid" : cardButton!.variant}
                    />
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ScrollCarousel>
    </section>
  );
};
