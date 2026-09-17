import Link from "next/link";
import styles from "./Navigation.module.scss";
import { Button } from "@/Components/Buttons/Button";

export const Navigation = ({ isOpen }: { isOpen: boolean }) => {
  const handleClick = () => {
    const element = document.getElementById("medlemskap");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <nav className={`${styles.navigation} ${isOpen ? styles.open : ""}`}>
      <div className={styles.navigationLinks}>
        <Link href="#om-klubben">Om klubben</Link>
        <Link href="#klasser">Klasser</Link>
        <Link href="#priser">Priser</Link>
        <Link href="#medlemskap">Medlemsskap</Link>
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
