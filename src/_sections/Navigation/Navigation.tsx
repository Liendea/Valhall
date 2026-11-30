import { Fragment } from "react";
import Link from "next/link";
import styles from "./Navigation.module.scss";
import { Button } from "@/_components/Button/Button";
import type { LinkButton, ResolvedLink } from "@/sanity/types/sanity";

type NavigationProps = {
  links: ResolvedLink[];
  // Knappen till höger i menyn, redigeras under Inställningar i Studio
  button: LinkButton | null;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

export const Navigation = ({
  links,
  button,
  isOpen,
  setIsOpen,
}: NavigationProps) => {
  // Stänger mobilmenyn när man väljer en länk eller knappen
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
          </Fragment>
        ))}
      </div>
      {button?.label && button.href && (
        <Button
          text={button.label}
          href={button.href}
          variant={"solid"}
          onClick={closeMenu}
        />
      )}
    </nav>
  );
};
