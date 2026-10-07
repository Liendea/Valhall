import { RichText } from "@/_components/RichText";
import type { AccordionItem } from "@/sanity/types/sanity";
import styles from "./Accordion.module.scss";

// Native <details>/<summary>: tangentbord, ARIA och öppna/stäng fungerar
// utan JS, så komponenten kan vara en serverkomponent.
// Samma `name` på alla <details> gör accordion exklusivt — bara en öppen
// åt gången. `name` måste därför vara unikt per accordion på sidan.

type AccordionProps = {
  name: string;
  items: AccordionItem[];
};

export const Accordion = ({ name, items }: AccordionProps) => {
  if (!items?.length) return null;

  return (
    <div className={styles.accordion}>
      {items.map((item) => (
        <details key={item._key} name={name} className={styles.item}>
          <summary className={styles.summary}>
            <h4 className={styles.title}>{item.title}</h4>
            <span className={styles.icon} aria-hidden="true" />
          </summary>

          <div className={styles.text}>
            <RichText value={item.body} />
          </div>
        </details>
      ))}
    </div>
  );
};
