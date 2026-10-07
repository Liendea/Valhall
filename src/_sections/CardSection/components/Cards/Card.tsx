"use client";

import { Button } from "../../../../_components/Button/Button";
import styles from "./Card.module.scss";

type CardProps = {
  headline: string;
  text?: string;
  // Knappen visas bara om varianten inte är "none" och det finns en text
  buttonText?: string | null;
  buttonVariant: "simple" | "primary" | "none";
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
          <div className={styles.cardHeader}>
            <h5>{headline}</h5>{" "}
          </div>

          <hr />
          {text && <p>{text}</p>}
          <h3>0{index}</h3>
          {buttonVariant !== "none" && buttonText && (
            <Button
              text={buttonText}
              onClick={() => {}}
              variant={buttonVariant}
            />
          )}
        </>
      )}

      {price && (
        <>
          <div className={styles.cardHeader}>
            <h5>{headline}</h5>
            <h5>{price}:-</h5>
          </div>
          <hr />
          {text && <p>{text}</p>}
          {buttonVariant !== "none" && buttonText && (
            <Button
              text={buttonText}
              onClick={() => {}}
              variant={buttonVariant}
            />
          )}
        </>
      )}
    </div>
  );
};
