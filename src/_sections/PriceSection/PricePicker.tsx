"use client";

import { useState } from "react";
import { Button } from "@/_components/Button/Button";
import type { MembershipProduct, PricingCard } from "@/sanity/types/sanity";
import styles from "./PriceSection.module.scss";

// Visningsytan till vänster visar det valda medlemskapet; listan till höger
// väljer vilket. Huvudalternativet (`featured` i Sanity, annars det första)
// är förvalt. Klientkomponent bara för valet — allt annat är statiskt.

const UNIT: Record<NonNullable<MembershipProduct["billingPeriod"]>, string> = {
  monthly: "kr/mån",
  yearly: "kr/år",
  "one-time": "kr",
};

const MEMBER_LABEL: Record<NonNullable<MembershipProduct["memberType"]>, string> = {
  adult: "Vuxen 18+",
  youth: "Ungdom 12–17 år",
  child: "Barn under 12 år",
};

const unitFor = (product: MembershipProduct) =>
  product.billingPeriod ? UNIT[product.billingPeriod] : "kr";

const hrefFor = (product: MembershipProduct) =>
  product.memberType ? `/medlemskap?typ=${product.memberType}` : "/medlemskap";

const formatPrice = (price: number) => price.toLocaleString("sv-SE");

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12l5 5L19 7" />
  </svg>
);

type PricePickerProps = {
  cards: PricingCard[];
  initialIndex: number;
};

export const PricePicker = ({ cards, initialIndex }: PricePickerProps) => {
  const [selected, setSelected] = useState(initialIndex);
  const card = cards[selected];
  const product = card.product;

  // Beskrivningen kan skrivas som en rad per förmån i Sanity — då blir det
  // en lista med bockar, annars ett vanligt stycke.
  const lines = (product.description ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className={`${styles.layout} ${cards.length > 1 ? "" : styles.single}`}>
      {/* aria-live så att skärmläsare får höra det nya priset vid byte */}
      <div className={styles.featured} aria-live="polite">
        {product.memberType && (
          <p className={styles.eyebrow}>{MEMBER_LABEL[product.memberType]}</p>
        )}
        <h3 className={styles.featuredName}>{product.name}</h3>
        <p className={styles.featuredPrice}>
          <span className={styles.amount}>{formatPrice(product.price)}</span>
          <span className={styles.unit}>{unitFor(product)}</span>
        </p>

        {lines.length > 1 ? (
          <ul className={styles.perks}>
            {lines.map((line) => (
              <li key={line}>
                <Check />
                {line}
              </li>
            ))}
          </ul>
        ) : (
          lines[0] && <p className={styles.featuredText}>{lines[0]}</p>
        )}

        {card.buttonVariant !== "none" && card.buttonText && (
          <div className={styles.featuredButton}>
            <Button text={card.buttonText} variant="solid" href={hrefFor(product)} />
          </div>
        )}
      </div>

      {cards.length > 1 && (
        <div className={styles.others}>
          <p className={styles.othersLabel} id="price-picker-label">
            Välj medlemskap
          </p>
          <ul className={styles.rows} aria-labelledby="price-picker-label">
            {cards.map((option, i) => {
              const isSelected = i === selected;
              return (
                <li key={option._key}>
                  <button
                    type="button"
                    className={styles.row}
                    data-selected={isSelected}
                    aria-pressed={isSelected}
                    onClick={() => setSelected(i)}
                  >
                    <span className={styles.rowText}>
                      <span className={styles.rowName}>{option.product.name}</span>
                      {option.product.memberType && (
                        <span className={styles.rowNote}>
                          {MEMBER_LABEL[option.product.memberType]}
                        </span>
                      )}
                    </span>
                    <span className={styles.rowPrice}>
                      {formatPrice(option.product.price)}
                      <span className={styles.rowUnit}>{unitFor(option.product)}</span>
                    </span>
                    <span className={styles.rowMarker} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};
