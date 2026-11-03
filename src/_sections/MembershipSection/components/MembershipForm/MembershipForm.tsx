"use client";

import { useSearchParams } from "next/navigation";
import {
  startTransition,
  useActionState,
  useState,
  type FormEvent,
} from "react";

import { ArrowIcon } from "@/_components/Icons/ArrowIcon-right";
import { createMembership } from "../../lib/actions";
import {
  isMinorType,
  memberTypeLabels,
  type BillingPeriod,
  type MemberType,
  type MembershipOption,
} from "../../types/types";
import { ConsentFields } from "./ConsentFields";
import { EmergencyContactFields } from "./EmergencyContactFields";
import { FieldErrorsContext } from "./Field";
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

  const isMinor = isMinorType(memberType);
  const options = products.filter((p) => p.memberType === memberType);
  // Finns inte vald period för den här typen, välj den som finns
  const selected =
    options.find((p) => p.billingPeriod === billingPeriod) ?? options[0];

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
