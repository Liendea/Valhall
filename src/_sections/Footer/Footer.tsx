import { isResolvedLink, type SiteSettings } from "@/sanity/types/sanity";
import styles from "./Footer.module.scss";
import Image from "next/image";
import Link from "next/link";

type FooterProps = {
  settings: SiteSettings | null;
};
export const Footer = ({ settings }: FooterProps) => {
  return (
    <footer className={styles.footer}>
      {/* Top section - blocks */}
      <div className={styles.topSection}>
        {/* Block - 1 */}
        <div className={styles.block}>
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

          <div className={styles.divider} />
          {/* Location */}
          <div className={styles.location}>
            <h4>Location</h4>
            <p>
              {settings?.address}
              <br />
              <Link
                href="https://www.google.com/maps/place/Valhall+Kampcenter+IF/@59.4832137,18.2752156,17z/data=!3m1!4b1!4m6!3m5!1s0x465f857943a61dbf:0x8ed12d4f38c5605!8m2!3d59.4832137!4d18.2777959!16s%2Fg%2F1pp2tzhg1?entry=ttu&g_ep=EgoyMDI2MDkyMi4wIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
              >
                Öppna i Google Maps <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </div>

        {/* Block - 2 */}
        <div className={styles.block}>
          {/* Öppettider */}
          <div className={styles.openingHours}>
            <h4>Tider</h4>
            {/* Nyckel–värde-par: dag → tider. <div> runt varje par är
                tillåtet i <dl> och behövs för radlayouten. */}
            <dl className={styles.flexCol}>
              {settings?.openingHours?.map((item) => (
                <div key={item._key} className={styles.row}>
                  <dt className={styles.day}>{item.day}:</dt>
                  <dd className={styles.hours}>{item.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={styles.divider} />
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
                <a href={`tel:${settings.contactPhone.replace(/[^\d+]/g, "")}`}>
                  {settings.contactPhone}
                </a>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className={styles.bottomSection}>
        {/* Logos */}
        <div className={styles.footerLogos}>
          <Image
            src="/logos/ValhallLogo.svg"
            width={500}
            height={100}
            alt=""
            className={styles.footerLogo}
          />
          <Image
            src="/logos/Logo_small.svg"
            alt=""
            className={styles.vegvisir}
            width={100}
            height={80}
          />
        </div>

        {/* Länkar */}
        <nav aria-label="Sidfot" className={styles.linkSection}>
          {settings?.footerLinks?.filter(isResolvedLink).map((link) => (
            <Link key={link._key} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Copyright */}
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
      </div>
    </footer>
  );
};
