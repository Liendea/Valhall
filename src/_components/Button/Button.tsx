import Link from "next/link";
import styles from "./Button.module.scss";

import { ArrowIcon } from "../Icons/ArrowIcon-right";

type ButtonProps = {
  text: string;
  variant?: "simple" | "primary" | "solid" | "none";
  href?: string;
  onClick?: () => void;
};

export const Button = ({ text, onClick, variant, href }: ButtonProps) => {
  const className = `${styles.Button} ${variant === "simple" ? styles.simple : ""} ${variant === "solid" ? styles.solid : ""}`;
  const content = (
    <>
      {text} <ArrowIcon />
    </>
  );

  if (href) {
    // Externa adresser öppnas i ny flik; sökvägar och ankare går via next/link.
    const isExternal = /^https?:\/\//.test(href);
    if (isExternal) {
      return (
        <a
          className={className}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
        >
          {content}
        </a>
      );
    }
    return (
      <Link className={className} href={href} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {content}
    </button>
  );
};
