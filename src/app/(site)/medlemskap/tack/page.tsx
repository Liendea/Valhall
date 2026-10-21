import type { Metadata } from "next";

import { Button } from "@/_components/Button/Button";
import { SectionHeader } from "@/_components/SectionHeader";

export const metadata: Metadata = { title: "Välkommen som medlem" };

// Stripe skickar hit efter lyckad betalning. Sidan visar bara ett tack —
// medlemmens status sätts av webhooken, inte av att någon besöker sidan.
export default function MembershipThanksPage() {
  return (
    <main>
      <SectionHeader
        title="Välkommen till Valhall!"
        subtitle="Tack för din anmälan. Du får ett kvitto via e-post från vår betalpartner Stripe. Ta med dig själv och träningskläder till ditt första pass — hälsoinformation och eventuella skador går du igenom med tränaren på plats."
      />
      <div style={{ paddingInline: "clamp(1rem, 5vw, 4rem)" }}>
        <Button text="Till startsidan" href="/" />
      </div>
    </main>
  );
}
