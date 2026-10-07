import { Fragment } from "react";
import Link from "next/link";
import styles from "./Navigation.module.scss";
import { Button } from "@/_components/Button/Button";
import type { NavLink } from "@/sanity/types/sanity";

type NavigationProps = {
  links: NavLink[];
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

export const Navigation = ({ links, isOpen, setIsOpen }: NavigationProps) => {
  const handleClick = () => {
    setIsOpen(false);
    const element = document.getElementById("priser");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Enkel stängning för länkar utan scroll-logik
  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className={`${styles.navigation} ${isOpen ? styles.open : ""}`}>
      <div className={styles.navigationLinks}>
        {links.map((link) => (
          <Fragment key={link._key}>
            {/* "/#" så att länken fungerar även från andra sidor än startsidan */}
            <Link href={`/#${link.target}`} onClick={closeMenu}>
              {link.label}
            </Link>
            <hr />
          </Fragment>
        ))}
      </div>
      <Button
        text="Bli medlem"
        onClick={() => {
          handleClick();
        }}
      />
    </nav>
  );
};
