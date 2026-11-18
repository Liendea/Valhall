"use client";

import Link from "next/link";
import { useId } from "react";

import { useFieldError, useValidateField } from "./Field";
import styles from "./MembershipForm.module.scss";

type ConsentFieldsProps = {
  /** Minderåriga: vårdnadshavaren lämnar samtycket */
  isMinor: boolean;
  privacyPolicyHref: string;
};

export const ConsentFields = ({
  isMinor,
  privacyPolicyHref,
}: ConsentFieldsProps) => {
  const mediaConsentId = useId();
  const privacyConsentId = useId();
  const privacyErrorId = useId();
  const privacyError = useFieldError("privacyConsent");
  const validate = useValidateField();

  return (
    <>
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
          aria-invalid={privacyError ? true : undefined}
          aria-describedby={privacyError ? privacyErrorId : undefined}
          // Felet försvinner så fort rutan kryssas i
          onChange={() => {
            if (privacyError) validate("privacyConsent");
          }}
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
      {privacyError && (
        <p id={privacyErrorId} className={styles.error}>
          {privacyError}
        </p>
      )}
    </>
  );
};
