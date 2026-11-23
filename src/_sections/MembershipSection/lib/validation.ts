import {
  isMinorType,
  memberTypeForAge,
  memberTypeLabels,
  type MemberType,
} from "../types/types";

// Validering av medlemsformuläret. Samma funktion körs i webbläsaren (för
// snabb återkoppling) och på servern (som är den som räknas — webbläsarens
// kontroller går att kringgå). Filen får därför inte importera något som
// bara fungerar på servern.

export type ValidatedMember = {
  memberType: MemberType;
  productId: string;
  firstName: string;
  lastName: string;
  personalNumber: string; // Normaliserat: ÅÅÅÅMMDD-XXXX
  phone: string; // Normaliserat: bara siffror, ev. inledande +
  email: string; // Gemener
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

export type FieldErrors = Record<string, string>;

type Result =
  | { data: ValidatedMember; fieldErrors?: undefined }
  | { data?: undefined; fieldErrors: FieldErrors };

// Maxlängder per fälttyp. Används även som maxLength på input-fälten.
export const MAX_LENGTH = {
  name: 50,
  street: 100,
  email: 100,
  phone: 20,
} as const;

// Bokstäver på alla språk (å, ü, é …), mellanslag, bindestreck, apostrof
// och punkt. Måste börja med en bokstav — "123" eller "-" är inget namn.
const NAME = /^\p{L}[\p{L}\p{M}' .-]*$/u;
// Gatuadress: bokstäver, siffror och vanliga skiljetecken, minst en bokstav
const STREET = /^(?=.*\p{L})[\p{L}\p{M}\d' .,/-]+$/u;
// E-post: inga tomma delar runt punkterna (a..b@x.se, a@x..se) och en
// toppdomän på minst två bokstäver. Adressen skickas till Stripe som
// customer_email, och Stripe avvisar hela sessionen om den är ogiltig.
const EMAIL = /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)*\.[a-z]{2,}$/i;
// Telefon: siffror, mellanslag, bindestreck, parenteser och ett inledande +.
// Antalet siffror kontrolleras separat (7–15, max enligt E.164).
const PHONE_CHARS = /^\+?[\d\s\-()]+$/;
const PHONE_DIGITS = { min: 7, max: 15 };
const POSTAL_CODE = /^(\d{3})\s?(\d{2})$/;
// Personnummer med 12 siffror (ÅÅÅÅMMDD-XXXX) eller 10 (ÅÅMMDD-XXXX).
// "+" i stället för "-" betyder att personen fyllt 100 (Skatteverkets regel).
const PERSONAL_NUMBER = /^(\d{2})?(\d{2})(\d{2})(\d{2})([-+])?(\d{4})$/;
// Kontroll- och formattecken (nollbyte, osynliga tecken) hör inte hemma i
// ett textfält. Radbrytningar och tabbar slås ihop till mellanslag innan.
const CONTROL = /[\p{Cc}\p{Cf}]/u;
const MAX_AGE = 110;

const MESSAGES = {
  required: "Fältet är obligatoriskt",
  control: "Fältet innehåller otillåtna tecken",
  name: "Använd bara bokstäver, mellanslag och bindestreck",
  street: "Ange en giltig gatuadress",
  email: "Ogiltig e-postadress",
  phone: "Ogiltigt telefonnummer",
  postalCode: "Ange postnummer som 123 45",
  personalNumber: "Ogiltigt personnummer – kontrollera datumet och de fyra sista siffrorna",
} as const;

// Luhn-kontroll på de tio sista siffrorna (ÅÅMMDDXXXX)
const luhn = (digits: string) => {
  const sum = [...digits].reduce((acc, char, i) => {
    let n = Number(char) * (i % 2 === 0 ? 2 : 1);
    if (n > 9) n -= 9;
    return acc + n;
  }, 0);
  return sum % 10 === 0;
};

const parsePersonalNumber = (value: string, today = new Date()) => {
  const match = PERSONAL_NUMBER.exec(value.replace(/\s/g, ""));
  if (!match) return null;
  const [, century, yy, month, rawDay, separator, last4] = match;
  // Samordningsnummer har 60 adderat till dagen
  const day = Number(rawDay) > 60 ? Number(rawDay) - 60 : Number(rawDay);

  // Med 10 siffror saknas århundradet: välj det senaste som ger ett datum
  // som redan har passerat, och gå tillbaka hundra år till vid "+".
  let year: number;
  if (century) {
    year = Number(century + yy);
  } else {
    year = Math.floor(today.getFullYear() / 100) * 100 + Number(yy);
    if (new Date(year, Number(month) - 1, day) > today) year -= 100;
    if (separator === "+") year -= 100;
  }

  const birthDate = new Date(year, Number(month) - 1, day);
  const validDate =
    birthDate.getFullYear() === year &&
    birthDate.getMonth() === Number(month) - 1 &&
    birthDate.getDate() === day &&
    birthDate <= today;
  if (!validDate || !luhn(`${yy}${month}${rawDay}${last4}`)) {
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

// +46 70-123 45 67 → +46701234567
const normalizePhone = (value: string) =>
  (value.startsWith("+") ? "+" : "") + value.replace(/\D/g, "");

export const validateMembership = (fd: FormData): Result => {
  const errors: FieldErrors = {};

  // NFC gör att "å" skrivet som a + ring räknas som samma tecken som "å".
  // Radbrytningar, tabbar och dubbla mellanslag blir ett mellanslag.
  const get = (key: string) =>
    String(fd.get(key) ?? "")
      .normalize("NFC")
      .replace(/\s+/g, " ")
      .trim();

  type Rule = {
    required: boolean;
    max: number;
    pattern?: RegExp;
    message?: string;
  };
  const text = (key: string, { required, max, pattern, message }: Rule) => {
    const value = get(key);
    if (!value) {
      if (required) errors[key] = MESSAGES.required;
    } else if (CONTROL.test(value)) {
      errors[key] = MESSAGES.control;
    } else if (value.length > max) {
      errors[key] = `Högst ${max} tecken`;
    } else if (pattern && !pattern.test(value)) {
      errors[key] = message ?? MESSAGES.required;
    }
    return value;
  };

  const name = (key: string) =>
    text(key, {
      required: true,
      max: MAX_LENGTH.name,
      pattern: NAME,
      message: MESSAGES.name,
    });

  const email = (key: string, required: boolean) =>
    text(key, {
      required,
      max: MAX_LENGTH.email,
      pattern: EMAIL,
      message: MESSAGES.email,
    }).toLowerCase();

  const phone = (key: string, required: boolean) => {
    const value = text(key, {
      required,
      max: MAX_LENGTH.phone,
      pattern: PHONE_CHARS,
      message: MESSAGES.phone,
    });
    if (value && !errors[key]) {
      // "(((((((" klarar teckenkontrollen men är inget nummer
      const digits = value.replace(/\D/g, "").length;
      if (digits < PHONE_DIGITS.min || digits > PHONE_DIGITS.max) {
        errors[key] = MESSAGES.phone;
      }
    }
    return value ? normalizePhone(value) : value;
  };

  const memberType = get("memberType");
  if (!(memberType in memberTypeLabels)) {
    return { fieldErrors: { memberType: "Välj typ av medlemskap" } };
  }
  const isMinor = isMinorType(memberType as MemberType);

  // Fälten kontrolleras i samma ordning som de står i formuläret, så att
  // det första felet i objektet också är det första på sidan.
  const firstName = name("firstName");
  const lastName = name("lastName");

  const personalNumberRaw = text("personalNumber", {
    required: true,
    max: 13,
  });
  const personalNumber =
    personalNumberRaw && !errors.personalNumber
      ? parsePersonalNumber(personalNumberRaw)
      : null;
  if (personalNumberRaw && !errors.personalNumber) {
    if (!personalNumber) {
      errors.personalNumber = MESSAGES.personalNumber;
    } else {
      const age = ageOn(personalNumber.birthDate);
      const expected = memberTypeForAge(age);
      if (age > MAX_AGE) {
        errors.personalNumber = "Kontrollera födelseåret";
      } else if (expected !== memberType) {
        errors.personalNumber = `Personen är ${age} år – välj ${memberTypeLabels[expected]}`;
      }
    }
  }

  // Minderåriga har inte alltid egen telefon/e-post — vårdnadshavarens räcker
  const memberPhone = phone("phone", !isMinor);
  const memberEmail = email("email", !isMinor);

  const street = text("street", {
    required: true,
    max: MAX_LENGTH.street,
    pattern: STREET,
    message: MESSAGES.street,
  });
  const postalCodeRaw = text("postalCode", {
    required: true,
    max: 6,
    pattern: POSTAL_CODE,
    message: MESSAGES.postalCode,
  });
  const city = name("city");

  let guardian: ValidatedMember["guardian"] = null;
  if (isMinor) {
    guardian = {
      firstName: name("guardianFirstName"),
      lastName: name("guardianLastName"),
      phone: phone("guardianPhone", true),
      email: email("guardianEmail", true),
    };
  }

  const emergencyName = name("emergencyName");
  const emergencyPhone = phone("emergencyPhone", true);

  if (fd.get("privacyConsent") !== "on") {
    errors.privacyConsent = "Du behöver godkänna integritetspolicyn";
  }

  const productId = get("productId");
  if (!productId) errors.productId = "Välj betalningsperiod";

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
      phone: memberPhone,
      email: memberEmail,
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
