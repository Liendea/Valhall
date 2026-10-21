export type MemberType = "adult" | "youth" | "child";
export type BillingPeriod = "monthly" | "yearly";

// Produkt som kan väljas i formuläret (se membershipFormProductsQuery)
export type MembershipOption = {
  _id: string;
  name: string;
  price: number;
  billingPeriod: BillingPeriod;
  memberType: MemberType;
};

export type MembershipFormState = {
  message?: string;
  fieldErrors?: Partial<Record<string, string>>;
};

export const memberTypeLabels: Record<MemberType, string> = {
  adult: "Vuxen",
  youth: "Ungdom",
  child: "Barn",
};

// Åldersgränser per medlemstyp (ålder vid anmälan). Används både för
// etiketterna i formuläret och för servervalideringen av personnumret.
export const memberTypeAges: Record<MemberType, { min: number; max?: number }> =
  {
    adult: { min: 18 },
    youth: { min: 12, max: 17 },
    child: { min: 0, max: 11 },
  };

export const memberTypeAgeLabel = (type: MemberType) => {
  const { min, max } = memberTypeAges[type];
  if (max === undefined) return `${min}+ år`;
  if (min === 0) return `under ${max + 1} år`;
  return `${min}–${max} år`;
};

export const memberTypeForAge = (age: number): MemberType =>
  (Object.keys(memberTypeAges) as MemberType[]).find((type) => {
    const { min, max } = memberTypeAges[type];
    return age >= min && (max === undefined || age <= max);
  }) ?? "adult";

// Under 18 → vårdnadshavare krävs och samtycken lämnas av vårdnadshavaren
export const isMinorType = (type: MemberType) => type !== "adult";

export const billingPeriodLabels: Record<
  BillingPeriod,
  { label: string; unit: string; per: string }
> = {
  monthly: { label: "Månadsvis", unit: "kr/mån", per: "per månad" },
  yearly: { label: "Årsvis", unit: "kr/år", per: "per år" },
};
