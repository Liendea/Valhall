import type { Metadata } from "next";

import styles from "./tack.module.scss";
import { Button } from "@/_components/Button/Button";

import Link from "next/link";

export const metadata: Metadata = { title: "Välkommen som medlem" };

// Stripe skickar hit efter lyckad betalning. Sidan visar bara ett tack —
// medlemmens status sätts av webhooken, inte av att någon besöker sidan.
export default function MembershipThanksPage() {
  return (
    <main className={styles.tackSection}>
      <div className={styles.container}>
        <h2> Välkommen till Valhall KC!</h2>
        <h3>
          Tack för din anmälan. Du får ett kvitto via e-post från vår
          betalpartner Stripe
        </h3>
        <p>
          Ta med dig själv och träningskläder till ditt första pass.
          Hälsoinformation och eventuella skador går du igenom med tränaren på
          plats.
        </p>
      </div>
      <div className={styles.container}>
        <h4>Undrar du något? </h4>
        <p>
          I vår <Link href="/#faq">FAQ </Link> kan du hitta svar på de flesta
          vanliga frågorna.{" "}
        </p>
        <p>
          Om du inte hittar svaret på dina funderingar där, är det bara att höra
          av dig till oss på mejlen:{" "}
        </p>
        <Link href="mailto:info@valhallkampcenter.se">
          info@valhallkampcenter.se
        </Link>{" "}
        <div className={styles.button}>
          <Button text="Till startsidan" href="/" />
        </div>
      </div>
    </main>
  );
}
