import { Card } from "@/Components/Cards/Card";
import styles from "./GenericSection.module.scss";
import Image from "next/image";

type GenericSectionProps = {
  sectionTitle: string;
  sectionSubtitle: string;
  children?: React.ReactNode;
};

export const GenericSection = (props: GenericSectionProps) => {
  return (
    <>
      <section className={styles.genericSection}>
        <div className={styles.sectionTitle}>
          <Image
            src="/icons/Arrow.svg"
            alt="Arrow right"
            className={styles.arrow}
            width={44}
            height={38}
          />
          <h3>{props.sectionTitle}</h3>
        </div>
        <h4 className={styles.sectionSubtitle}>{props.sectionSubtitle}</h4>

        {/* Render any children passed to the GenericSection component */}

        <Card />
      </section>
      <hr />
    </>
  );
};
