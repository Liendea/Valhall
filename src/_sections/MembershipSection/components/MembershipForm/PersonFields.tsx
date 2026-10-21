import { Field } from "./Field";
import styles from "./MembershipForm.module.scss";

type PersonFieldsProps = {
  /** Minderåriga: kontaktuppgifter valfria och autofyll av */
  isMinor: boolean;
};

export const PersonFields = ({ isMinor }: PersonFieldsProps) => {
  // Webbläsarens autofyll fyller annars i förälderns egna uppgifter i
  // barnets fält. Adressen delas oftast, så den får autofyllas.
  const personal = (value: string) => (isMinor ? "off" : value);

  return (
    <div className={styles.grid}>
      <Field
        name="firstName"
        label="Förnamn"
        autoComplete={personal("given-name")}
      />
      <Field
        name="lastName"
        label="Efternamn"
        autoComplete={personal("family-name")}
      />
      <Field
        name="personalNumber"
        label="Personnummer"
        placeholder="ÅÅÅÅMMDD-XXXX"
        inputMode="numeric"
        pattern="\d{8}-?\d{4}"
        title="Ange personnummer som ÅÅÅÅMMDD-XXXX"
      />
      {/* Minderåriga har inte alltid egen telefon/e-post — då räcker vårdnadshavarens */}
      <Field
        name="phone"
        label="Telefon"
        type="tel"
        required={!isMinor}
        autoComplete={personal("tel")}
      />
      <Field
        name="email"
        label="E-post"
        type="email"
        required={!isMinor}
        autoComplete={personal("email")}
      />
      <Field name="street" label="Gatuadress" autoComplete="street-address" />
      <Field
        name="postalCode"
        label="Postnummer"
        inputMode="numeric"
        autoComplete="postal-code"
        pattern="\d{3}\s?\d{2}"
        title="Ange postnummer som 123 45"
      />
      <Field name="city" label="Ort" autoComplete="address-level2" />
    </div>
  );
};
