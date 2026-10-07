import { RichText } from "@/_components/RichText";
import type { TextBlock as TextBlockData } from "@/sanity/types/sanity";
import styles from "./TextBlock.module.scss";

// Textblock (underrubrik + text). Kan ligga fristående i pageBuilder eller
// som block i AboutSection. Har medvetet ingen SectionHeader.
type TextBlockProps = {
  title: string;
  body: TextBlockData["body"];
};

export const TextBlock = ({ title, body }: TextBlockProps) => {
  return (
    <article className={styles.textBlock}>
      <h5>{title}</h5>
      <div className={styles.body}>
        <RichText value={body} />
      </div>
    </article>
  );
};
