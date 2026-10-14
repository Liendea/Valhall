"use client";

import styles from "./Header.module.scss";
import Image from "next/image";
import { Navigation } from "../Navigation/Navigation";
import type { ResolvedLink } from "@/sanity/types/sanity";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Så här många pixlar måste man scrolla åt ett håll innan headern reagerar
// — annars fladdrar den vid små rörelser (t.ex. tumme på mobil).
const SCROLL_THRESHOLD = 8;

type HeaderProps = {
  navLinks: ResolvedLink[];
};

export const Header = ({ navLinks }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);

  // Låser bakgrundsscroll medan fullskärmsmenyn är öppen (mobil).
  useEffect(() => {
    document.body.classList.toggle("no-scroll", isOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [isOpen]);

  // Döljer headern vid scroll nedåt och visar den igen så fort man scrollar
  // uppåt. Alltid synlig högst upp på sidan.
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;
      if (Math.abs(delta) < SCROLL_THRESHOLD) return;

      // currentY > 0 i villkoret: iOS "studsar" till negativa värden i toppen
      setIsHidden(delta > 0 && currentY > 0);
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // En öppen meny ska aldrig kunna glida ut ur bild.
  const hideHeader = isHidden && !isOpen;

  return (
    <header className={`${styles.header} ${hideHeader ? styles.hidden : ""}`}>
      <div className={styles.flexRow}>
        <Link href="/">
          {" "}
          <Image
            src="/logos/ValhallLogo.svg"
            alt="Valhall Logo"
            className={styles.logo}
            width={150}
            height={50}
          />
        </Link>
        <button
          type="button"
          className={`${styles["hamburger-button"]} ${isOpen ? styles.open : ""}`}
          aria-label={isOpen ? "Stäng meny" : "Öppna meny"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className={styles["hamburger-line"]} />
          <span className={styles["hamburger-line"]} />
          <span className={styles["hamburger-line"]} />
        </button>
      </div>

      <Navigation links={navLinks} isOpen={isOpen} setIsOpen={setIsOpen} />
    </header>
  );
};
