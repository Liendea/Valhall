import styles from "./Button.module.scss";

import { ArrowIcon } from "../Icons/ArrowIcon";

type ButtonProps = {
  text: string;
  onClick: () => void;
  variant?: "simple" | "primary";
};

export const Button = ({ text, onClick, variant }: ButtonProps) => {
  return (
    <button
      className={`${styles.Button} ${variant === "simple" ? styles.simple : ""}`}
      onClick={onClick}
    >
      {text} <ArrowIcon />
    </button>
  );
};
