import Link from "next/link";
import styles from "./Navigation.module.scss";
import { Button } from "@/_components/Button/Button";

type NavigationProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

export const Navigation = ({ isOpen, setIsOpen }: NavigationProps) => {
  const handleClick = () => {
    setIsOpen(false);
    const element = document.getElementById("medlemskap");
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
        <Link href="#om-klubben" onClick={closeMenu}>
          Om klubben
        </Link>
        <hr />
        <Link href="#klasser" onClick={closeMenu}>
          Klasser
        </Link>
        <hr />
        <Link href="#priser" onClick={closeMenu}>
          Priser
        </Link>
        <hr />
        <Link href="#medlemskap" onClick={closeMenu}>
          Medlemsskap
        </Link>
        <hr />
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
