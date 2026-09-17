import styles from "./Footer.module.scss";
import Image from "next/image";
import Link from "next/link";

export const Footer = () => {
  return (
    <>
      <footer className={styles.footer}>
        <hr />
        <div className={styles.topSection}>
          <div className={styles.topSectionLeft}>
            <p>Välkommen till föreningen</p>
            <h2>Kontakta klubben</h2>
          </div>
          <div className={styles.topSectionRight}>
            <div className={styles.leftFlex}>
              <div>
                <h4>Kontakt</h4>
                <p>valhallkc@gmail.com</p>
                <p>07312344678</p>
              </div>
              <hr />
              <div>
                <h4>Tider</h4>
                <p>Måndag</p>
                <p>Tisdag</p>
                <p>Onsdag</p>
                <p>Torsdag</p>
                <p>Fredag</p>
                <p>Lördag</p>
                <p>Söndag</p>
              </div>
            </div>

            <div className={styles.rightFlex}>
              <div>
                <h4>Location</h4>
                <p>
                  Videtäppan Rallarvägen 17
                  <br />
                  184 40 Åkersberga
                  <br />
                  Öppna i Google Maps→
                </p>
              </div>
              <hr />
              <div>
                <h4>Följ oss</h4>
                <div className={styles.socials}>
                  <Link href="/">
                    <Image
                      src="/icons/Facebook.svg"
                      alt="facebook icon"
                      width="24"
                      height="25"
                    />
                    Facebook
                  </Link>
                  <Link href="/">
                    <Image
                      src="/icons/Instagram.svg"
                      alt="facebook icon"
                      width="25"
                      height="25"
                    />
                    Instagram
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr />
        {/*Bottom section*/}
        <div className={styles.bottomSection}>
          <div className={styles.linkSection}>
            <div className={styles.links}>
              <Link href="#faq">FAQ</Link>
              <Link href="#contact">Kontakt</Link>
              <Link href="#privacy">Integritetspolicy</Link>
              <Link href="#tränare">Tränare</Link>
              <Link href="#medlemsskap">Medlemsskap</Link>
              <Link href="#priser">Priser</Link>
              <Link href="#klasser">Klasser</Link>
            </div>
            <div className={styles.links}>
              <Link href="#faq">FAQ</Link>
              <Link href="#contact">Kontakt</Link>
              <Link href="#privacy">Integritetspolicy</Link>
              <Link href="#tränare">Tränare</Link>
              <Link href="#medlemsskap">Medlemsskap</Link>
              <Link href="#priser">Priser</Link>
              <Link href="#klasser">Klasser</Link>
            </div>
          </div>
          <Image
            src="/logos/Logo_small.svg"
            alt="Valhall Logo"
            className={styles.logo}
            width={100}
            height={100}
          />
        </div>
      </footer>
    </>
  );
};
