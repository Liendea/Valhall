import { MAX_LENGTH } from "../../lib/validation";
import { Field, formatPhone } from "./Field";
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
        autoCapitalize="words"
        maxLength={MAX_LENGTH.name}
      />
      <Field
        name="guardianLastName"
        label="Efternamn"
        autoComplete="family-name"
        autoCapitalize="words"
        maxLength={MAX_LENGTH.name}
      />
      <Field
        name="guardianPhone"
        label="Telefon"
        type="tel"
        autoComplete="tel"
        maxLength={MAX_LENGTH.phone}
        format={formatPhone}
      />
      <Field
        name="guardianEmail"
        label="E-post"
        type="email"
        autoComplete="email"
        maxLength={MAX_LENGTH.email}
      />
    </div>
  </>
);
