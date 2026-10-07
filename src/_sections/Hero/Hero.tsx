import { HomePage } from "@/sanity/types/sanity";
import styles from "./Hero.module.scss";
import Image from "next/image";
import { Button } from "@/_components/Button/Button";

type HeroSectionProps = {
  data: HomePage;
};

export const Hero = ({ data }: HeroSectionProps) => {
  // Knapparna kommer från homePage.heroButtons i Sanity. En knapp utan mål
  // (t.ex. halvfärdig i ett utkast) hoppas över i stället för att bli en
  // död knapp.
  const buttons = (data.heroButtons ?? [])
    .map((button) => ({
      ...button,
      href:
        button.linkType === "section"
          ? button.target && `/#${button.target}`
          : button.href,
    }))
    .filter(
      (button): button is typeof button & { href: string } =>
        Boolean(button.label && button.href),
    );

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/logos/Logo.svg"
            alt="Valhall Logo"
            className={styles.logo}
            width={200}
            height={200}
          />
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
      <hr />
    </>
  );
};
