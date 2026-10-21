"use client";

import Link from "next/link";
import {
  createContext,
  startTransition,
  useActionState,
  useContext,
  useId,
  useState,
  type FormEvent,
} from "react";

import { ArrowIcon } from "@/_components/Icons/ArrowIcon";
import { createMembership } from "../actions";
import {
  billingPeriodLabels,
  isMinorType,
  memberTypeAgeLabel,
  memberTypeLabels,
  type BillingPeriod,
  type MemberType,
  type MembershipFormState,
  type MembershipOption,
} from "../types";
import styles from "./MembershipForm.module.scss";
import { useSearchParams } from "next/navigation";

type MembershipFormProps = {
  /** Produkter med medlemstyp och betalperiod, hämtade från Sanity */
  products: MembershipOption[];
  /** Numret i legend, t.ex. 1 → "Vuxen #1" */
  memberNumber?: number;
  defaultMemberType?: MemberType;
  /** Sökväg till integritetspolicyn */
  privacyPolicyHref?: string;
};

const formatPrice = (value: number) =>
  new Intl.NumberFormat("sv-SE").format(value);

// Serverns fältfel delas via context, så att varje Field hittar sitt eget
const FieldErrorsContext =
  createContext<MembershipFormState["fieldErrors"]>(undefined);

type FieldProps = {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
  pattern?: string;
  title?: string;
};

const Field = ({
  name,
  label,
  type = "text",
  required = true,
  ...rest
}: FieldProps) => {
  const id = `${useId()}-${name}`;
  const errorId = `${id}-error`;
  const error = useContext(FieldErrorsContext)?.[name];

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={styles.input}
        {...rest}
      />
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
};

export const MembershipForm = ({
  products,

  privacyPolicyHref = "/integritetspolicy",
}: MembershipFormProps) => {
  const typ = useSearchParams().get("typ");

  const [state, formAction, pending] = useActionState(createMembership, {});
  const [memberType, setMemberType] = useState<MemberType>(
    typ && typ in memberTypeLabels ? (typ as MemberType) : "adult",
  );
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("monthly");
  const mediaConsentId = useId();
  const privacyConsentId = useId();

  const isMinor = isMinorType(memberType);
  // Webbläsarens autofyll fyller annars i förälderns egna uppgifter i
  // barnets fält. Adressen delas oftast, så den får autofyllas.
  const personalAutoComplete = (value: string) => (isMinor ? "off" : value);

  const options = products.filter((p) => p.memberType === memberType);
  const monthly = options.find((p) => p.billingPeriod === "monthly");
  const yearly = options.find((p) => p.billingPeriod === "yearly");
  // Finns inte vald period för den här typen, välj den som finns
  const selected =
    options.find((p) => p.billingPeriod === billingPeriod) ?? options[0];
  const yearlySaving =
    monthly && yearly ? monthly.price * 12 - yearly.price : 0;

  // Formuläret skickas via onSubmit i stället för <form action>, eftersom
  // React annars tömmer alla fält efter inskick — även när servern
  // svarar med valideringsfel.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => formAction(formData));
  };

  return (
    <FieldErrorsContext.Provider value={state.fieldErrors}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <fieldset className={styles.optionGroup}>
          <legend className={styles.label}>Typ av medlemskap</legend>
          {(Object.keys(memberTypeLabels) as MemberType[]).map((type) => (
            <label key={type} className={styles.radio}>
              <input
                type="radio"
                name="memberType"
                value={type}
                checked={memberType === type}
                onChange={() => setMemberType(type)}
              />
              {memberTypeLabels[type]}
              <span className={styles.radioPrice}>
                {memberTypeAgeLabel(type)}
              </span>
            </label>
          ))}
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>
            {memberTypeLabels[memberType]}{" "}
          </legend>

          <div className={styles.grid}>
            <Field
              name="firstName"
              label="Förnamn"
              autoComplete={personalAutoComplete("given-name")}
            />
            <Field
              name="lastName"
              label="Efternamn"
              autoComplete={personalAutoComplete("family-name")}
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
              autoComplete={personalAutoComplete("tel")}
            />
            <Field
              name="email"
              label="E-post"
              type="email"
              required={!isMinor}
              autoComplete={personalAutoComplete("email")}
            />
            <Field
              name="street"
              label="Gatuadress"
              autoComplete="street-address"
            />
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

          {isMinor && (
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
          )}

          <h4 className={styles.divider}>Anhörig vid akut händelse</h4>
          <div className={styles.grid}>
            <Field name="emergencyName" label="Namn anhörig" />
            <Field name="emergencyPhone" label="Telefon anhörig" type="tel" />
          </div>

          <h4 className={styles.divider}>Övrigt</h4>
          <div className={styles.checkbox}>
            <input id={mediaConsentId} name="mediaConsent" type="checkbox" />
            <label htmlFor={mediaConsentId}>
              {isMinor
                ? "Jag som vårdnadshavare godkänner att bilder/video från träning och event där mitt barn syns kan publiceras på klubbens sociala medier."
                : "Jag godkänner att bilder/video från träning och event där jag syns kan publiceras på klubbens sociala medier."}
            </label>
          </div>

          <div className={styles.checkbox}>
            <input
              id={privacyConsentId}
              name="privacyConsent"
              type="checkbox"
              required
            />
            <label htmlFor={privacyConsentId}>
              {isMinor
                ? "Jag som vårdnadshavare godkänner att Valhall Kampcenter sparar mina och mitt barns personuppgifter enligt klubbens "
                : "Jag godkänner att Valhall Kampcenter sparar mina personuppgifter enligt klubbens "}
              <Link href={privacyPolicyHref} target="_blank">
                integritetspolicy
              </Link>
              .<span aria-hidden="true"> *</span>
            </label>
          </div>
          {state.fieldErrors?.privacyConsent && (
            <p className={styles.error}>{state.fieldErrors.privacyConsent}</p>
          )}
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>Betalning</legend>

          {options.length === 0 ? (
            <p className={styles.hint}>
              Det finns inget medlemskap för{" "}
              {memberTypeLabels[memberType].toLowerCase()} att teckna just nu.
              Kontakta klubben.
            </p>
          ) : (
            <>
              <div
                className={styles.optionGroup}
                role="radiogroup"
                aria-label="Betalningsperiod"
              >
                {[monthly, yearly].map(
                  (product) =>
                    product && (
                      <label key={product._id} className={styles.radio}>
                        <input
                          type="radio"
                          name="productId"
                          value={product._id}
                          checked={selected?._id === product._id}
                          onChange={() =>
                            setBillingPeriod(product.billingPeriod)
                          }
                        />
                        {billingPeriodLabels[product.billingPeriod].label}
                        <span className={styles.radioPrice}>
                          {formatPrice(product.price)}{" "}
                          {billingPeriodLabels[product.billingPeriod].unit}
                        </span>
                      </label>
                    ),
                )}
              </div>

              {selected && (
                <div className={styles.summary} aria-live="polite">
                  <span className={styles.label}>Att betala</span>
                  <p className={styles.total}>
                    {formatPrice(selected.price)} kr{" "}
                    <span>
                      {billingPeriodLabels[selected.billingPeriod].per}
                    </span>
                  </p>
                  {selected.billingPeriod === "yearly" && yearlySaving > 0 && (
                    <p className={styles.hint}>
                      Du sparar {formatPrice(yearlySaving)} kr per år jämfört
                      med månadsvis betalning.
                    </p>
                  )}
                  <p className={styles.hint}>
                    Betalningen dras automatiskt varje{" "}
                    {selected.billingPeriod === "monthly" ? "månad" : "år"}{" "}
                    tills medlemskapet sägs upp.
                  </p>
                </div>
              )}
            </>
          )}
        </fieldset>

        <div className={styles.actions}>
          {state.message && (
            <p className={styles.formError} role="alert">
              {state.message}
            </p>
          )}
          <button
            type="submit"
            className={styles.submit}
            disabled={pending || !selected}
          >
            {pending ? "Skickar…" : "Bli medlem"}
            <ArrowIcon />
          </button>
        </div>
      </form>
    </FieldErrorsContext.Provider>
  );
};
