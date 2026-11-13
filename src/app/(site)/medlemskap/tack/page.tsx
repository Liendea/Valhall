import type { Metadata } from "next";

import styles from "./tack.module.scss";
import { Button } from "@/_components/Button/Button";
import { SectionHeader } from "@/_components/SectionHeader";
import Link from "next/link";

export const metadata: Metadata = { title: "Välkommen som medlem" };

// Stripe skickar hit efter lyckad betalning. Sidan visar bara ett tack —
// medlemmens status sätts av webhooken, inte av att någon besöker sidan.
export default function MembershipThanksPage() {
  return (
    <main className={styles.tackSection}>
      <SectionHeader
        title="Välkommen till Valhall!"
        subtitle="Tack för din anmälan. Du får ett kvitto via e-post från vår betalpartner Stripe. "
      />

      <div className={styles.container}>
        <p>
          Ta med dig själv och träningskläder till ditt första pass.
          Hälsoinformation och eventuella skador går du igenom med tränaren på
          plats.
        </p>
        <p>Undrar du något? </p>
        <div className={styles.flexRow}>
          <Link href="/#faq">HÄR </Link>
          <p>kan du hitta svar på de flesta vanliga frågorna. </p>
        </div>
        <p>
          Om du inte hittar svaret på dina funderingar där, är det bara att höra
          av dig till oss på mejlen:{" "}
        </p>
        <Link href="mailto:info@valhallkampcenter.se">info@valhallkampcenter.se</Link>{" "}
        <div className={styles.button}>
          <Button text="Till startsidan" href="/" />
        </div>
      </div>
    </main>
  );
}
