"use client";

import { Button } from "../Button/Button";
import styles from "./Card.module.scss";

type CardProps = {
  headline: string;
  text?: string;
  buttonText: string;
  buttonVariant: "simple" | "primary";
  index?: number;
  price?: number;
};

export const Card = ({
  headline,
  text,
  buttonText,
  buttonVariant,
  index,
  price,
}: CardProps) => {
  return (
    <div className={styles.card}>
      {price && <h4>{price}:-</h4>}
      {index && <h4>0{index}</h4>}

      <h5>{headline}</h5>
      <hr />
      {text && <p>{text}</p>}
      <Button text={buttonText} onClick={() => {}} variant={buttonVariant} />
    </div>
  );
};
