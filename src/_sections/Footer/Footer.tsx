import { isResolvedLink, type SiteSettings } from "@/sanity/types/sanity";
import { Square } from "@/_components/Icons/Square";
import { ArrowIcon_up } from "@/_components/Icons/ArrowIcon-up";
import styles from "./Footer.module.scss";
import Image from "next/image";
import Link from "next/link";

type FooterProps = {
  settings: SiteSettings | null;
};

const MAPS_URL =
  "https://www.google.com/maps/place/Valhall+Kampcenter+IF/@59.4832137,18.2752156,17z/data=!3m1!4b1!4m6!3m5!1s0x465f857943a61dbf:0x8ed12d4f38c5605!8m2!3d59.4832137!4d18.2777959!16s%2Fg%2F1pp2tzhg1?entry=ttu&g_ep=EgoyMDI2MDkyMi4wIKXMDSoASAFQAw%3D%3D";

// Ikoner för plattformarna som går att välja i Sanity (siteSettings.socialLinks).
// Inline-SVG med currentColor så att de följer länkfärgen vid hover.
const socialIcons: Record<string, React.ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z" />
    </svg>
  ),
  TikTok: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6" />
    </svg>
  ),
};

export const Footer = ({ settings }: FooterProps) => {
  const footerLinks = (settings?.footerLinks ?? []).filter(isResolvedLink);
  const socialLinks = (settings?.socialLinks ?? []).filter(
    (link) => link.url && link.platform,
  );
  const phoneHref = settings?.contactPhone?.replace(/[^\d+]/g, "");

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        {/* Klubbens värdeord */}
        <div className={styles.intro}>
          <p className={styles.eyebrow}>
            <Square size={8} /> {settings?.siteName ?? "Valhall Kampcenter IF"}
          </p>
          <p className={styles.statement}>
            Glädje. Mod.
            <br />
            Respekt.
          </p>
          <p className={styles.lead}>
            Thaiboxning för barn, ungdomar och vuxna i Åkersberga.
          </p>
        </div>

        {/* Adress */}
        <div className={styles.column}>
          <h3 className={styles.label}>Hitta hit</h3>
          {settings?.address && (
            <p className={styles.address}>{settings.address}</p>
          )}
          <a
            className={styles.accentLink}
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Öppna i Google Maps <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Kontakt */}
        <div className={styles.column}>
          <h3 className={styles.label}>Kontakt</h3>
          {settings?.contactEmail && (
            <a href={`mailto:${settings.contactEmail}`}>
              {settings.contactEmail}
            </a>
          )}
          {settings?.contactPhone && phoneHref && (
            <a href={`tel:${phoneHref}`}>{settings.contactPhone}</a>
          )}
        </div>

        {/* Länkar från Sanity */}
        <nav aria-label="Sidfot" className={styles.column}>
          <h3 className={styles.label}>Sidor</h3>
          <div className={styles.links}>
            {footerLinks.map((link) => (
              <Link key={link._key} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      {/* Wordmark + vegvisir */}
      <div className={styles.brand}>
        <Image
          src="/logos/ValhallLogo.svg"
          width={740}
          height={89}
          alt="Valhall KC"
          className={styles.wordmark}
        />
        <div className={styles.vegvisir} aria-hidden="true" />
      </div>

      <div className={styles.bottom}>
        <p className={styles.legal}>
          © {new Date().getFullYear()} Valhall Kampcenter IF · Org.nr
          802552-8822
        </p>

        <div className={styles.actions}>
          {socialLinks.map((link) => (
            <a
              key={link._key}
              href={link.url!}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.platform!}
              className={styles.social}
            >
              {socialIcons[link.platform!] ?? link.platform}
            </a>
          ))}
          <a href="#" className={styles.toTop}>
            Till toppen <ArrowIcon_up size={10} />
          </a>
        </div>
      </div>
    </footer>
  );
};
