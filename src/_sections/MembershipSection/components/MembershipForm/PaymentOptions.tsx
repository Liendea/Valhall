import {
  billingPeriodLabels,
  memberTypeLabels,
  type MemberType,
  type MembershipOption,
} from "../../types/types";
import styles from "./MembershipForm.module.scss";
import Image from "next/image";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("sv-SE").format(value);

type PaymentOptionsProps = {
  memberType: MemberType;
  /** Produkter för vald medlemstyp */
  options: MembershipOption[];
  selected?: MembershipOption;
  onSelect: (product: MembershipOption) => void;
};

export const PaymentOptions = ({
  memberType,
  options,
  selected,
  onSelect,
}: PaymentOptionsProps) => {
  if (options.length === 0) {
    return (
      <p className={styles.hint}>
        Det finns inget medlemskap för{" "}
        {memberTypeLabels[memberType].toLowerCase()} att teckna just nu.
        Kontakta klubben.
      </p>
    );
  }

  const monthly = options.find((p) => p.billingPeriod === "monthly");
  const yearly = options.find((p) => p.billingPeriod === "yearly");
  const yearlySaving =
    monthly && yearly ? monthly.price * 12 - yearly.price : 0;

  return (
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
                  onChange={() => onSelect(product)}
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
            <span>{billingPeriodLabels[selected.billingPeriod].per}</span>
          </p>
          {selected.billingPeriod === "yearly" && yearlySaving > 0 && (
            <p className={styles.hint}>
              Du sparar {formatPrice(yearlySaving)} kr per år jämfört med
              månadsvis betalning.
            </p>
          )}
          <p className={styles.hint}>
            Betalningen dras automatiskt varje{" "}
            {selected.billingPeriod === "monthly" ? "månad" : "år"} tills
            medlemskapet sägs upp.
          </p>
        </div>
      )}
      <div className={styles.paymentOptions}>
        <p>
          All betalning sker säkert med Stripe. Du kan välja mellan
          kortbetalning eller Klarna.
        </p>
        <div className={styles.paymentLogos}>
          <Image
            src="/images/Stripe.png"
            width={100}
            height={50}
            alt="Stripe"
          />
          <Image
            src="/images/Klarna.svg"
            width={100}
            height={50}
            alt="Klarna"
          />
          <Image src="/images/Visa.svg" width={100} height={60} alt="Visa" />
          <Image
            src="/images/Mastercard.png"
            width={50}
            height={30}
            alt="Mastercard"
          />
        </div>
      </div>
    </>
  );
};
