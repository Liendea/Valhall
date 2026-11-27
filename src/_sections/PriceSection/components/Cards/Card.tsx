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
  price,
  memberType,
}: CardProps) => {
  return (
    <>
      {/* typeof i stället för truthy-kontroll — annars försvinner 0 kr */}
      {typeof price === "number" && (
        <div className={styles.priceCard}>
          <div className={styles.cardHeader}>
            <h3>{headline}</h3>
            {text && <p>{text}</p>}
          </div>

          <div className={styles.button}>
            <div className={styles.priceContainer}>
            <p>Månadsavgift:</p>
            <p className={styles.price}>{price}:-</p>
            </div>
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
