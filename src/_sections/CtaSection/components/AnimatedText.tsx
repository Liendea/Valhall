"use client";

import { useEffect, useState, type CSSProperties } from "react";
import styles from "./AnimatedText.module.scss";

// Tiden för in-/utglidning och hur länge texten står still. SLIDE_MS skickas
// till CSS som --slide-ms så att intervallet och animationen inte glider isär.
const SLIDE_MS = 600;
const HOLD_MS = 2000;

type AnimatedTextProps = {
  texts: string[];
};

// Visar en text i taget: glider in från höger, står still, glider ut till
// vänster samtidigt som nästa kommer in. Loopar så länge det finns ≥ 2 texter.
//
// Bara aktuell och föregående text renderas. `key={tick}` gör att den aktuella
// behåller sitt element när den byter klass enter → exit, medan nästa text
// monteras som ett nytt element (fungerar därför även med bara två texter).
export const AnimatedText = ({ texts }: AnimatedTextProps) => {
  const [tick, setTick] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = texts.length;

  useEffect(() => {
    if (count < 2 || paused) return;
    const id = setInterval(() => setTick((t) => t + 1), SLIDE_MS + HOLD_MS);
    return () => clearInterval(id);
  }, [count, paused]);

  if (count === 0) return null;
  if (count === 1) return <span className={styles.single}>{texts[0]}</span>;

  const current = tick % count;
  const previous = (tick - 1 + count) % count;

  return (
    <span
      className={styles.wrapper}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Skärmläsare får alla texter en gång i stället för en oändlig loop */}
      <span className={styles.srOnly}>{texts.join(", ")}</span>

      <span
        className={styles.track}
        aria-hidden="true"
        style={{ "--slide-ms": `${SLIDE_MS}ms` } as CSSProperties}
      >
        {tick > 0 && (
          <span key={tick - 1} className={`${styles.item} ${styles.exit}`}>
            {texts[previous]}
          </span>
        )}
        <span key={tick} className={`${styles.item} ${styles.enter}`}>
          {texts[current]}
        </span>
      </span>
    </span>
  );
};
