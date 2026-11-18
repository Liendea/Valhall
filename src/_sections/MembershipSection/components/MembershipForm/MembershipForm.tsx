"use client";

import { useSearchParams } from "next/navigation";
import {
  startTransition,
  useActionState,
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";

import { ArrowIcon } from "@/_components/Icons/ArrowIcon-right";
import { createMembership } from "../../lib/actions";
import { validateMembership, type FieldErrors } from "../../lib/validation";
import {
  isMinorType,
  memberTypeLabels,
  type BillingPeriod,
  type MemberType,
  type MembershipOption,
} from "../../types/types";
import { ConsentFields } from "./ConsentFields";
import { EmergencyContactFields } from "./EmergencyContactFields";
import { FieldErrorsContext, FieldValidationContext } from "./Field";
import { GuardianFields } from "./GuardianFields";
import { MemberTypeSelect } from "./MemberTypeSelect";
import { PaymentOptions } from "./PaymentOptions";
import { PersonFields } from "./PersonFields";
import styles from "./MembershipForm.module.scss";

type MembershipFormProps = {
  /** Produkter med medlemstyp och betalperiod, hämtade från Sanity */
  products: MembershipOption[];
  /** Sökväg till integritetspolicyn */
  privacyPolicyHref?: string;
};

// ?typ=youth från priskorten förväljer medlemstyp. Okända värden ignoreras.
const parseMemberType = (value: string | null): MemberType =>
  value && value in memberTypeLabels ? (value as MemberType) : "adult";

// Flyttar fokus till det första felmarkerade fältet i formulärets ordning,
// så att tangentbords- och skärmläsaranvändare hamnar rätt direkt.
const focusFirstError = (form: HTMLFormElement, errors: FieldErrors) => {
  const first = Array.from(form.elements).find(
    (el): el is HTMLInputElement =>
      el instanceof HTMLInputElement && Boolean(errors[el.name]),
  );
  first?.focus();
};

// Äger formulärets tillstånd och inskick. Underkomponenterna renderar bara.
export const MembershipForm = ({
  products,
  privacyPolicyHref = "/integritetspolicy",
}: MembershipFormProps) => {
  const searchParams = useSearchParams();
  const [state, formAction, pending] = useActionState(createMembership, {});
  const [memberType, setMemberType] = useState<MemberType>(() =>
    parseMemberType(searchParams.get("typ")),
  );
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("monthly");
  const formRef = useRef<HTMLFormElement>(null);

  // Fel från webbläsarens validering. null = visa serverns fel (om några).
  // Samma validateMembership körs på servern, så reglerna kan inte glida isär.
  const [clientErrors, setClientErrors] = useState<FieldErrors | null>(null);
  const errors = clientErrors ?? state.fieldErrors;

  const validateField = useCallback(
    (name: string) => {
      const form = formRef.current;
      if (!form) return;
      const error = validateMembership(new FormData(form)).fieldErrors?.[name];
      setClientErrors((prev) => {
        const next: FieldErrors = {};
        for (const [key, value] of Object.entries(
          prev ?? state.fieldErrors ?? {},
        )) {
          if (value) next[key] = value;
        }
        if (error) next[name] = error;
        else delete next[name];
        return next;
      });
    },
    [state.fieldErrors],
  );

  // Åldern i personnumret avgör medlemstypen. Byter man typ efter ett
  // ålders-fel ska felet räknas om direkt.
  useEffect(() => {
    if (errors?.personalNumber) validateField("personalNumber");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [memberType]);

  // Svarar servern med fältfel (t.ex. om JavaScript-valideringen kringgåtts)
  // hamnar fokus på det första.
  useEffect(() => {
    if (state.fieldErrors && formRef.current) {
      focusFirstError(formRef.current, state.fieldErrors as FieldErrors);
    }
  }, [state.fieldErrors]);

  const isMinor = isMinorType(memberType);
  const options = products.filter((p) => p.memberType === memberType);
  // Finns inte vald period för den här typen, välj den som finns
  const selected =
    options.find((p) => p.billingPeriod === billingPeriod) ?? options[0];

  // Formuläret skickas via onSubmit i stället för <form action>, eftersom
  // React annars tömmer alla fält efter inskick — även när servern
  // svarar med valideringsfel.
  // Valideringen körs först i webbläsaren: är något fel skickas ingenting,
  // och ingen medlem sparas eller Stripe-session skapas.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const { fieldErrors } = validateMembership(formData);
    if (fieldErrors) {
      setClientErrors(fieldErrors);
      focusFirstError(form, fieldErrors);
      return;
    }
    setClientErrors(null);
    startTransition(() => formAction(formData));
  };

  const errorCount = clientErrors ? Object.keys(clientErrors).length : 0;
  const message =
    errorCount > 0
      ? `Kontrollera ${errorCount === 1 ? "det markerade fältet" : `de ${errorCount} markerade fälten`}.`
      : clientErrors
        ? undefined
        : state.message;

  return (
    <FieldErrorsContext.Provider value={errors}>
      <FieldValidationContext.Provider value={validateField}>
        {/* noValidate: webbläsarens egna felbubblor ersätts av samma
          meddelanden som servern ger. required/pattern finns kvar för
          skärmläsare och autofyll. */}
        <form
          ref={formRef}
          className={styles.form}
          onSubmit={handleSubmit}
          noValidate
        >
          <MemberTypeSelect value={memberType} onChange={setMemberType} />

          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>
              {memberTypeLabels[memberType]}
            </legend>
            <PersonFields isMinor={isMinor} />
            {isMinor && <GuardianFields />}
            <EmergencyContactFields />
            <ConsentFields
              isMinor={isMinor}
              privacyPolicyHref={privacyPolicyHref}
            />
          </fieldset>

          <fieldset className={styles.fieldset}>
            <legend className={styles.legend}>Betalning</legend>
            <PaymentOptions
              memberType={memberType}
              options={options}
              selected={selected}
              onSelect={(product) => setBillingPeriod(product.billingPeriod)}
            />
          </fieldset>

          <div className={styles.actions}>
            {message && (
              <p className={styles.formError} role="alert">
                {message}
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
      </FieldValidationContext.Provider>
    </FieldErrorsContext.Provider>
  );
};
