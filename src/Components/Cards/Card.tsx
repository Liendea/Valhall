"use client";

import { Button } from "../Buttons/Button";
import styles from "./Card.module.scss";

type CardProps = {
  headline: string;
  text: string;
};

export const Card = (props: CardProps) => {
  return (
    <div className={styles.card}>
      <h4>01</h4>
      <h5>{props.headline}Headline</h5>
      <hr />
      <p>
        {props.text}Vårt sigill är en symbol för att hitta sin riktning. För oss
        handlar träningen om just det: vi möter dig där du är och hjälper dig
        hitta vägen vidare.
      </p>
      <Button text="Bli medlem" onClick={() => {}} variant="simple" />
    </div>
  );
};
