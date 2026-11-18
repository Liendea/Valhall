import { MAX_LENGTH } from "../../lib/validation";
import { Field, formatPhone } from "./Field";
import styles from "./MembershipForm.module.scss";

export const EmergencyContactFields = () => (
  <>
    <h4 className={styles.divider}>Anhörig vid akut händelse</h4>
    <div className={styles.grid}>
      <Field
        name="emergencyName"
        label="Namn anhörig"
        autoComplete="off"
        autoCapitalize="words"
        maxLength={MAX_LENGTH.name}
      />
      <Field
        name="emergencyPhone"
        label="Telefon anhörig"
        type="tel"
        autoComplete="off"
        maxLength={MAX_LENGTH.phone}
        format={formatPhone}
      />
    </div>
  </>
);
