import { Fragment } from "react";
import Link from "next/link";
import styles from "./Navigation.module.scss";
import { Button } from "@/_components/Button/Button";
import type { ResolvedLink } from "@/sanity/types/sanity";

type NavigationProps = {
  links: ResolvedLink[];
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
    <nav
      id="main-navigation"
      aria-label="Huvudmeny"
      className={`${styles.navigation} ${isOpen ? styles.open : ""}`}
    >
      <div className={styles.navigationLinks}>
        {links.map((link) => (
          <Fragment key={link._key}>
            {/* href kommer färdig från GROQ: /#sektion, /sida eller en adress */}
            <Link href={link.href} onClick={closeMenu}>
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
