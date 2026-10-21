"use client";

import { createContext, useContext, useId } from "react";

import type { MembershipFormState } from "../../types/types";
import styles from "./MembershipForm.module.scss";

// Serverns fältfel delas via context, så att varje Field hittar sitt eget
// utan att felen behöver skickas genom varje fältgrupp.
export const FieldErrorsContext =
  createContext<MembershipFormState["fieldErrors"]>(undefined);

export const useFieldError = (name: string) =>
  useContext(FieldErrorsContext)?.[name];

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

export const Field = ({
  name,
  label,
  type = "text",
  required = true,
  ...rest
}: FieldProps) => {
  const id = `${useId()}-${name}`;
  const errorId = `${id}-error`;
  const error = useFieldError(name);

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
