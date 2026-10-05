import styles from "./Footer.module.scss";
import Image from "next/image";
import Link from "next/link";

export const Footer = () => {
  return (
    <>
      <footer className={styles.footer}>
        <hr />
        <div className={styles.topSection}>
          {/* Vänsta sidan (Logotyper) */}
          <div className={styles.topSectionLeft}>
            <h4>Välkommen till föreningen</h4>
            <div className={styles.footerLogos}>
              <Image
                src="/logos/ValhallLogo.svg"
                width={500}
                height={300}
                alt="logo"
                className={styles.footerLogo}
              />
              <Image
                src="/logos/Logo_small.svg"
                alt="Valhall Logo"
                className={styles.vegvisir}
                width={100}
                height={100}
              />
            </div>
          </div>
          {/* Högra sidan (Kontakt, location, tider, följs oss)*/}
          <div className={styles.topSectionRight}>
            {/* Vänster flexItem (Kontakt + tider) */}
            <div className={styles.leftFlex}>
              <div>
                <h4>Kontakt</h4>
                <p>valhallkc@gmail.com</p>
                <p>07312344678</p>
              </div>
              <hr />
              <div>
                <h4>Tider</h4>
                <div className={styles.openingHours}>
                  <div>
                    <p>Måndag</p>
                    <p>Tisdag</p>
                    <p>Onsdag</p>
                    <p>Torsdag</p>
                    <p>Fredag</p>
                    <p>Lördag</p>
                    <p>Söndag</p>
                  </div>
                  <div>
                    <p>18-21</p>
                    <p>18-21</p>
                    <p>18-21</p>
                    <p>18-21</p>
                    <p>18-21</p>
                    <p>18-21</p>
                    <p>18-21</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Höger  flexItem (Location + FöljOss) */}
            <div className={styles.rightFlex}>
              <div>
                <h4>Location</h4>
                <p>
                  Videtäppan Rallarvägen 17
                  <br />
                  184 40 Åkersberga
                  <br />
                  <Link
                    href="https://www.google.com/maps/place/Valhall+Kampcenter+IF/@59.4832137,18.2752156,17z/data=!3m1!4b1!4m6!3m5!1s0x465f857943a61dbf:0x8ed12d4f38c5605!8m2!3d59.4832137!4d18.2777959!16s%2Fg%2F1pp2tzhg1?entry=ttu&g_ep=EgoyMDI2MDkyMi4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                  >
                    Öppna i Google Maps→
                  </Link>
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

        {/* Bottom section */}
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
        </div>
      </footer>
    </>
  );
};
