import { Field } from "./Field";
import styles from "./MembershipForm.module.scss";

// Visas bara för minderåriga. Fälten finns inte i DOM:en annars, så de
// varken krävs eller skickas med för vuxna.
export const GuardianFields = () => (
  <>
    <h4 className={styles.divider}>Vårdnadshavare</h4>
    <div className={styles.grid}>
      <Field
        name="guardianFirstName"
        label="Förnamn"
        autoComplete="given-name"
      />
      <Field
        name="guardianLastName"
        label="Efternamn"
        autoComplete="family-name"
      />
      <Field
        name="guardianPhone"
        label="Telefon"
        type="tel"
        autoComplete="tel"
      />
      <Field
        name="guardianEmail"
        label="E-post"
        type="email"
        autoComplete="email"
      />
    </div>
  </>
);
