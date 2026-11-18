import { MAX_LENGTH } from "../../lib/validation";
import { Field, formatPhone, formatPostalCode } from "./Field";
import styles from "./MembershipForm.module.scss";

// ÅÅÅÅMMDDXXXX → ÅÅÅÅMMDD-XXXX. Bindestrecket läggs till först när den
// nionde siffran skrivs, så att backsteg över det fungerar som vanligt.
// Mobilens sifferknappsats saknar bindestreck, därav formateringen.
const formatPersonalNumber = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 12);
  return digits.length > 8
    ? `${digits.slice(0, 8)}-${digits.slice(8)}`
    : digits;
};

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
        autoCapitalize="words"
        maxLength={MAX_LENGTH.name}
      />
      <Field
        name="lastName"
        label="Efternamn"
        autoComplete={personal("family-name")}
        autoCapitalize="words"
        maxLength={MAX_LENGTH.name}
      />
      <Field
        name="personalNumber"
        label="Personnummer"
        placeholder="ÅÅÅÅMMDD-XXXX"
        inputMode="numeric"
        pattern="\d{8}-?\d{4}"
        maxLength={13}
        format={formatPersonalNumber}
      />
      {/* Minderåriga har inte alltid egen telefon/e-post — då räcker vårdnadshavarens */}
      <Field
        name="phone"
        label="Telefon"
        type="tel"
        required={!isMinor}
        autoComplete={personal("tel")}
        maxLength={MAX_LENGTH.phone}
        format={formatPhone}
      />
      <Field
        name="email"
        label="E-post"
        type="email"
        required={!isMinor}
        autoComplete={personal("email")}
        maxLength={MAX_LENGTH.email}
      />
      <Field
        name="street"
        label="Gatuadress"
        autoComplete="street-address"
        maxLength={MAX_LENGTH.street}
      />
      <Field
        name="postalCode"
        label="Postnummer"
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="123 45"
        pattern="\d{3}\s?\d{2}"
        maxLength={6}
        format={formatPostalCode}
      />
      <Field
        name="city"
        label="Ort"
        autoComplete="address-level2"
        autoCapitalize="words"
        maxLength={MAX_LENGTH.name}
      />
    </div>
  );
};
