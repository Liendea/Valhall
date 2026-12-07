import styles from "./SectionDivider.module.scss";

// Avdelare med klubbens sigill mellan två linjer. Ren dekoration — dold
// för skärmläsare. Placeras av PageBuilder mitt på sidan.
export const SectionDivider = () => (
  <div className={styles.divider} aria-hidden="true">
    <span className={styles.line} />
    <span className={styles.emblem} />
    <span className={styles.line} />
  </div>
);
