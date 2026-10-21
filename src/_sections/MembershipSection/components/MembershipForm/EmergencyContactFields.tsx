import { Field } from "./Field";
import styles from "./MembershipForm.module.scss";

export const EmergencyContactFields = () => (
  <>
    <h4 className={styles.divider}>Anhörig vid akut händelse</h4>
    <div className={styles.grid}>
      <Field name="emergencyName" label="Namn anhörig" />
      <Field name="emergencyPhone" label="Telefon anhörig" type="tel" />
    </div>
  </>
);
