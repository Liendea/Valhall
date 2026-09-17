import styles from "./Hero.module.scss";
import Image from "next/image";

export const Hero = () => {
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
          <h1>Valhall Kampcenter</h1>
          <p>
            Välkommen till Valhall KC
            <br />
            Klubben för alla!
          </p>
        </div>
      </section>
      <hr />
    </>
  );
};
