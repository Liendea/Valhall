"use client";

import { createContext, useContext, useId, type ChangeEvent } from "react";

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
  maxLength?: number;
  /** Formaterar värdet medan man skriver, t.ex. lägger till bindestreck */
  format?: (value: string) => string;
};

// Skriver om fältets värde och behåller markören efter samma antal siffror
// som innan, så att den inte hoppar till slutet när man rättar mitt i.
const applyFormat = (
  input: HTMLInputElement,
  format: (value: string) => string,
) => {
  const formatted = format(input.value);
  if (formatted === input.value) return;

  const caret = input.selectionStart ?? input.value.length;
  const digitsBeforeCaret = input.value
    .slice(0, caret)
    .replace(/\D/g, "").length;

  input.value = formatted;

  let position = 0;
  let digitsSeen = 0;
  while (position < formatted.length && digitsSeen < digitsBeforeCaret) {
    if (/\d/.test(formatted[position])) digitsSeen++;
    position++;
  }
  input.setSelectionRange(position, position);
};

export const Field = ({
  name,
  label,
  type = "text",
  required = true,
  format,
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
        onChange={
          format
            ? (e: ChangeEvent<HTMLInputElement>) =>
                applyFormat(e.currentTarget, format)
            : undefined
        }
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
