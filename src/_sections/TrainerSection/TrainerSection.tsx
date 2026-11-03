"use client";

import { TrainerItem } from "./Trainer/Trainer";
import { SectionHeader } from "@/_components/SectionHeader";
import type { Trainer } from "@/sanity/types/sanity";
import styles from "./TrainerSection.module.scss";
import { useState } from "react";
import { Button } from "@/_components/Button/Button";
import { ArrowIcon_down } from "@/_components/Icons/ArrowIcon-down";
import { ArrowIcon_up } from "@/_components/Icons/ArrowIcon-up";
// Ren layout-wrapper, samma mönster som CardSection. Används för allt
// Trainer-innehåll från Sanity
type TrainerSectionProps = {
  title: string;
  subtitle?: string;
  anchor?: string | null;
  items: Trainer[];
};

export const TrainerSection = ({
  title,
  subtitle,
  anchor,
  items,
}: TrainerSectionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <hr />
      <SectionHeader title={title} subtitle={subtitle} anchor={anchor} />
      <section
        className={`${styles.trainerSection} ${isOpen ? styles.open : ""}`}
      >
        <TrainerItem items={items} />

        {isOpen && (
          <button className={styles.button} onClick={() => setIsOpen(!isOpen)}>
            Visa färre <ArrowIcon_up />{" "}
          </button>
        )}
        {!isOpen && (
          <button className={styles.button} onClick={() => setIsOpen(!isOpen)}>
            {" "}
            Visa mer <ArrowIcon_down />
          </button>
        )}
      </section>
    </>
  );
};
