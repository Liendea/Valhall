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
      {index && (
        <>
          <h3>0{index}</h3> <h5>{headline}</h5>{" "}
        </>
      )}

      {price && (
        <div className={styles.cardHeader}>
          <h5>{price}:-</h5>
          <h5>{headline}</h5>
        </div>
      )}
      <hr />
      {text && <p>{text}</p>}
      <Button text={buttonText} onClick={() => {}} variant={buttonVariant} />
    </div>
  );
};
