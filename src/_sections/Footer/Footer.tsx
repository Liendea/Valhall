import { isResolvedLink, type SiteSettings } from "@/sanity/types/sanity";
import styles from "./Footer.module.scss";
import Image from "next/image";
import Link from "next/link";

type FooterProps = {
  settings: SiteSettings | null;
};
export const Footer = ({ settings }: FooterProps) => {
  return (
    <>
      <footer className={styles.footer}>
        {/* Top section (Logotyper + (kontakt och öppetider) + (adress och socials) */}
        <div className={styles.topSection}>
          {/* Top Section Left - (Logotyper) */}
          <div className={styles.topSectionLeft}>
            <h3>Välkommen till föreningen</h3>
            <div className={styles.footerLogos}>
              <Image
                src="/logos/ValhallLogo.svg"
                width={600}
                height={100}
                alt="logo"
                className={styles.footerLogo}
              />
              <Image
                src="/logos/Logo_small.svg"
                alt="Valhall Logo"
                className={styles.vegvisir}
                width={100}
                height={80}
              />
            </div>
            <Image
              src="/images/GMR.svg"
              alt="Glädje mod respekt"
              className={styles.gmr}
              width={500}
              height={100}
            />
          </div>
          {/* Top Section Right - (Kontakt, location, tider, socials)*/}
          <div className={styles.topSectionRight}>
            {/* Left flexItem (Kontakt + tider) */}
            <div className={styles.leftFlex}>
              {/* Contact */}
              <div className={styles.contact}>
                <h4>Kontakt</h4>
                {settings?.contactEmail && (
                  <a href={`mailto:${settings?.contactEmail}`}>
                    <p> {settings?.contactEmail} </p>
                  </a>
                )}
                {settings?.contactPhone && (
                  <p>
                    <a
                      href={`tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`}
                    >
                      {settings.contactPhone}
                    </a>
                  </p>
                )}
              </div>
              {/* Öppettider */}
              <div className={styles.openingHours}>
                <h4>Tider</h4>
                <div className={styles.flexCol}>
                  {settings?.openingHours?.map((item, index) => (
                    <li key={index}>
                      <p className={styles.day}>{item.day}: </p>
                      <p className={styles.hours}>{item.hours}</p>
                    </li>
                  ))}
                </div>
              </div>
            </div>

            {/* Höger  flexItem (Adress + FöljOss) */}
            <div className={styles.rightFlex}>
              {/* Adress */}
              <div className={styles.location}>
                <h4>Location</h4>
                <p>
                  {settings?.address}
                  <br />
                  <Link
                    href="https://www.google.com/maps/place/Valhall+Kampcenter+IF/@59.4832137,18.2752156,17z/data=!3m1!4b1!4m6!3m5!1s0x465f857943a61dbf:0x8ed12d4f38c5605!8m2!3d59.4832137!4d18.2777959!16s%2Fg%2F1pp2tzhg1?entry=ttu&g_ep=EgoyMDI2MDkyMi4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                  >
                    Öppna i Google Maps →
                  </Link>
                </p>
              </div>
              {/* Social media */}
              <div className={styles.socialMedia}>
                <h4>Följ oss</h4>
                <div className={styles.socials}>
                  {settings?.socialLinks?.map((link) =>
                    link.url && link.platform ? (
                      <Link
                        key={link._key}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Image
                          src={`/icons/${link.platform}.svg`}
                          alt=""
                          width={24}
                          height={24}
                        />
                        {link.platform}
                      </Link>
                    ) : null,
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className={styles.bottomSection}>
          <div className={styles.linkSection}>
            <div className={styles.links}>
              {settings?.footerLinks?.filter(isResolvedLink).map((link) => (
                <Link key={link._key} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.copyright}>
          <p>
            Valhall Kampcenter IF · Org.nr 802552-8822 · Rallarvägen 17, 184 40
            Åkersberga · info@valhallkampcenter.se
          </p>
          <p>
            Copyright © {new Date().getFullYear()} Valhall Kampcenter. All
            rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};
