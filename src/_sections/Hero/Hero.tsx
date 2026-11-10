import type { HomePage } from "@/sanity/types/sanity";
import styles from "./Hero.module.scss";
import { Button } from "@/_components/Button/Button";
import { HeroVideo } from "./HeroVideo";

type HeroSectionProps = {
  data: HomePage;
};

export const Hero = ({ data }: HeroSectionProps) => {
  // Knapparna kommer från homePage.heroButtons i Sanity. En knapp utan mål
  // (t.ex. halvfärdig i ett utkast) hoppas över i stället för att bli en
  // död knapp.
  const buttons = (data.heroButtons ?? []).filter(
    (button): button is typeof button & { label: string; href: string } =>
      Boolean(button.label && button.href),
  );

  return (
    <section className={styles.hero}>
      <HeroVideo />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.heroImage}>
        <div role="img" aria-label="Valhall Logo" className={styles.logo} />
      </div>

      <div className={styles.heroContent}>
        <h1>{data.heroTitle}</h1>
        <p>{data.heroSubtitle}</p>
      </div>
      {buttons.length > 0 && (
        <div className={styles.heroButtons}>
          {buttons.map((button) => (
            <Button
              key={button._key}
              text={button.label}
              variant={button.variant}
              href={button.href}
            />
          ))}
        </div>
      )}
    </section>
  );
};
