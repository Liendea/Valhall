"use client";

import {
  createContext,
  useContext,
  useId,
  type ChangeEvent,
  type FocusEvent,
} from "react";

import type { MembershipFormState } from "../../types/types";
import styles from "./MembershipForm.module.scss";

// Fältfelen (från webbläsarens eller serverns validering) delas via
// context, så att varje Field hittar sitt eget utan att felen behöver
// skickas genom varje fältgrupp.
export const FieldErrorsContext =
  createContext<MembershipFormState["fieldErrors"]>(undefined);

export const useFieldError = (name: string) =>
  useContext(FieldErrorsContext)?.[name];

// Validerar ett enskilt fält mot samma regler som servern använder
export const FieldValidationContext = createContext<(name: string) => void>(
  () => {},
);

export const useValidateField = () => useContext(FieldValidationContext);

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
  autoCapitalize?: "off" | "words" | "sentences";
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
  const validate = useValidateField();

  // Validera när man lämnar fältet — men bara om något har skrivits.
  // Tomma obligatoriska fält markeras först vid inskick, så att man inte
  // får fel bara av att tabba förbi ett fält.
  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    if (e.currentTarget.value.trim() || error) validate(name);
  };

  // Ett fält som redan är markerat som fel valideras om medan man skriver,
  // så att felet försvinner direkt när värdet blir rätt.
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (format) applyFormat(e.currentTarget, format);
    if (error) validate(name);
  };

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
        onBlur={handleBlur}
        onChange={handleChange}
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

// --- Formaterare för fält där bara vissa tecken är meningsfulla ---

// Tar bort allt utom siffror, mellanslag, bindestreck, parenteser och ett
// inledande +. Bokstäver kan alltså inte skrivas in i ett telefonfält.
export const formatPhone = (value: string) =>
  value.replace(/[^\d+\s\-()]/g, "").replace(/(?!^)\+/g, "");

// 12345 → 123 45. Bara siffror, högst fem.
export const formatPostalCode = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 5);
  return digits.length > 3
    ? `${digits.slice(0, 3)} ${digits.slice(3)}`
    : digits;
};
