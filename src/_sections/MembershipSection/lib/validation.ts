import {
  isMinorType,
  memberTypeForAge,
  memberTypeLabels,
  type MemberType,
} from "../types/types";

// Servervalidering av medlemsformuläret. Webbläsarens validering går att
// kringgå, så allt kontrolleras igen här innan något sparas.

export type ValidatedMember = {
  memberType: MemberType;
  productId: string;
  firstName: string;
  lastName: string;
  personalNumber: string; // Normaliserat: ÅÅÅÅMMDD-XXXX
  phone: string;
  email: string;
  street: string;
  postalCode: string; // Normaliserat: 123 45
  city: string;
  guardian: {
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
  } | null;
  emergencyName: string;
  emergencyPhone: string;
  mediaConsent: boolean;
};

type Result =
  | { data: ValidatedMember; fieldErrors?: undefined }
  | { data?: undefined; fieldErrors: Record<string, string> };

const MAX_LENGTH = 100;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s\-()]{7,20}$/;
const POSTAL_CODE = /^(\d{3})\s?(\d{2})$/;
const PERSONAL_NUMBER = /^(\d{4})(\d{2})(\d{2})-?(\d{4})$/;

// Luhn-kontroll på de tio sista siffrorna (ÅÅMMDDXXXX)
const luhn = (digits: string) => {
  const sum = [...digits].reduce((acc, char, i) => {
    let n = Number(char) * (i % 2 === 0 ? 2 : 1);
    if (n > 9) n -= 9;
    return acc + n;
  }, 0);
  return sum % 10 === 0;
};

const parsePersonalNumber = (value: string) => {
  const match = PERSONAL_NUMBER.exec(value);
  if (!match) return null;
  const [, year, month, rawDay, last4] = match;
  // Samordningsnummer har 60 adderat till dagen
  const day = Number(rawDay) > 60 ? Number(rawDay) - 60 : Number(rawDay);
  const birthDate = new Date(Number(year), Number(month) - 1, day);
  const validDate =
    birthDate.getFullYear() === Number(year) &&
    birthDate.getMonth() === Number(month) - 1 &&
    birthDate.getDate() === day &&
    birthDate <= new Date();
  if (!validDate || !luhn(`${year.slice(2)}${month}${rawDay}${last4}`)) {
    return null;
  }
  return { normalized: `${year}${month}${rawDay}-${last4}`, birthDate };
};

const ageOn = (birthDate: Date, today = new Date()) => {
  let age = today.getFullYear() - birthDate.getFullYear();
  const hadBirthday =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() >= birthDate.getDate());
  if (!hadBirthday) age -= 1;
  return age;
};

export const validateMembership = (fd: FormData): Result => {
  const errors: Record<string, string> = {};
  const get = (key: string) => String(fd.get(key) ?? "").trim();

  const required = (key: string) => {
    const value = get(key);
    if (!value) errors[key] = "Fältet är obligatoriskt";
    else if (value.length > MAX_LENGTH) errors[key] = "För långt värde";
    return value;
  };
  const optional = (key: string) => {
    const value = get(key);
    if (value.length > MAX_LENGTH) errors[key] = "För långt värde";
    return value;
  };
  const check = (
    key: string,
    value: string,
    pattern: RegExp,
    message: string,
  ) => {
    if (value && !errors[key] && !pattern.test(value)) errors[key] = message;
  };

  const memberType = get("memberType");
  if (!(memberType in memberTypeLabels)) {
    return { fieldErrors: { memberType: "Välj typ av medlemskap" } };
  }
  const isMinor = isMinorType(memberType as MemberType);

  const productId = get("productId");
  if (!productId) errors.productId = "Välj betalningsperiod";

  const firstName = required("firstName");
  const lastName = required("lastName");

  const personalNumberRaw = required("personalNumber");
  const personalNumber = personalNumberRaw
    ? parsePersonalNumber(personalNumberRaw)
    : null;
  if (personalNumberRaw && !errors.personalNumber) {
    if (!personalNumber) {
      errors.personalNumber = "Ogiltigt personnummer";
    } else {
      const age = ageOn(personalNumber.birthDate);
      const expected = memberTypeForAge(age);
      if (expected !== memberType) {
        errors.personalNumber = `Personen är ${age} år – välj ${memberTypeLabels[expected]}`;
      }
    }
  }

  const phone = isMinor ? optional("phone") : required("phone");
  check("phone", phone, PHONE, "Ogiltigt telefonnummer");
  const email = isMinor ? optional("email") : required("email");
  check("email", email, EMAIL, "Ogiltig e-postadress");

  const street = required("street");
  const postalCodeRaw = required("postalCode");
  check("postalCode", postalCodeRaw, POSTAL_CODE, "Ange postnummer som 123 45");
  const city = required("city");

  let guardian: ValidatedMember["guardian"] = null;
  if (isMinor) {
    guardian = {
      firstName: required("guardianFirstName"),
      lastName: required("guardianLastName"),
      phone: required("guardianPhone"),
      email: required("guardianEmail"),
    };
    check("guardianPhone", guardian.phone, PHONE, "Ogiltigt telefonnummer");
    check("guardianEmail", guardian.email, EMAIL, "Ogiltig e-postadress");
  }

  const emergencyName = required("emergencyName");
  const emergencyPhone = required("emergencyPhone");
  check("emergencyPhone", emergencyPhone, PHONE, "Ogiltigt telefonnummer");

  if (fd.get("privacyConsent") !== "on") {
    errors.privacyConsent = "Du behöver godkänna integritetspolicyn";
  }

  if (Object.keys(errors).length > 0 || !personalNumber) {
    return { fieldErrors: errors };
  }

  const postal = POSTAL_CODE.exec(postalCodeRaw)!;

  return {
    data: {
      memberType: memberType as MemberType,
      productId,
      firstName,
      lastName,
      personalNumber: personalNumber.normalized,
      phone,
      email,
      street,
      postalCode: `${postal[1]} ${postal[2]}`,
      city,
      guardian,
      emergencyName,
      emergencyPhone,
      mediaConsent: fd.get("mediaConsent") === "on",
    },
  };
};
