"use client";

import styles from "./Header.module.scss";
import Image from "next/image";
import { Navigation } from "../Navigation/Navigation";

import { useEffect, useState } from "react";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Låser bakgrundsscroll medan fullskärmsmenyn är öppen (mobil).
  useEffect(() => {
    document.body.classList.toggle("no-scroll", isOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [isOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.flexRow}>
        <Image
          src="/logos/ValhallLogo.svg"
          alt="Valhall Logo"
          className={styles.logo}
          width={150}
          height={50}
        />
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

      <Navigation isOpen={isOpen} setIsOpen={setIsOpen} />
    </header>
  );
};
