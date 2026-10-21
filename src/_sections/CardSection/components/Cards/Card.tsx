"use client";

import { Button } from "../../../../_components/Button/Button";
import styles from "./Card.module.scss";
import { MemberType } from "@/_sections/MembershipSection/types/types";

type CardProps = {
  headline: string;
  text?: string;
  // Knappen visas bara om varianten inte är "none" och det finns en text
  buttonText?: string | null;
  buttonVariant: "simple" | "primary" | "none";
  index?: number;
  price?: number;
  memberType?: MemberType;
};

export const Card = ({
  headline,
  text,
  buttonText,
  buttonVariant,
  index,
  price,
  memberType,
}: CardProps) => {
  return (
    <>
      {index && (
        <div className={styles.indexCard}>
          <div className={styles.cardHeader}>
            <h3>0{index}</h3> <h5>{headline}</h5>
          </div>

          {text && <p>{text}</p>}

          {buttonVariant !== "none" && buttonText && (
            <Button
              text={buttonText}
              onClick={() => {}}
              variant={buttonVariant}
            />
          )}
        </div>
      )}

      {/* typeof i stället för truthy-kontroll — annars försvinner 0 kr */}
      {typeof price === "number" && (
        <div className={styles.priceCard}>
          <div className={styles.cardHeader}>
            <h5>{headline}</h5>
            {text && <p>{text}</p>}
          </div>

          <div className={styles.button}>
            <h5 className={styles.price}>{price}:-</h5>
            {buttonVariant !== "none" && buttonText && (
              <Button
                text={buttonText}
                variant={buttonVariant}
                href={
                  memberType ? `/medlemskap?typ=${memberType}` : "/medlemskap"
                }
              />
            )}
          </div>
        </div>
      )}
    </>
  );
};
