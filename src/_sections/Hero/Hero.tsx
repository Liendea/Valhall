import { HomePage } from "@/sanity/types/sanity";
import styles from "./Hero.module.scss";
import Image from "next/image";

type HeroSectionProps = {
  data: HomePage;
};

export const Hero = ({ data }: HeroSectionProps) => {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src="/logos/logo.svg"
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
      </section>
      <hr />
    </>
  );
};
