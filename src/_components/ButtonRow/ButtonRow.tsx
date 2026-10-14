import { Button } from "@/_components/Button/Button";
import type { LinkButton } from "@/sanity/types/sanity";
import styles from "./ButtonRow.module.scss";

type ButtonRowProps = {
  buttons: LinkButton[] | null | undefined;
};

// Renderar en buttonBlock. Knappar utan text eller mål (t.ex. halvfärdiga i
// ett utkast) hoppas över i stället för att bli döda knappar.
export const ButtonRow = ({ buttons }: ButtonRowProps) => {
  const valid = (buttons ?? []).filter(
    (button): button is LinkButton & { label: string; href: string } =>
      Boolean(button.label && button.href),
  );
  if (valid.length === 0) return null;

  return (
    <div className={styles.buttonRow}>
      {valid.map((button) => (
        <Button
          key={button._key}
          text={button.label}
          variant={button.variant}
          href={button.href}
        />
      ))}
    </div>
  );
};
