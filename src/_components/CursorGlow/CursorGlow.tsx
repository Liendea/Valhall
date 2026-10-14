"use client";

import { useEffect, useRef } from "react";
import styles from "./CursorGlow.module.scss";

// Hur stor del av avståndet till pekaren glow:en flyttar per frame (0–1).
// Lägre = mer eftersläpning.
const EASE = 0.15;

export const CursorGlow = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Bara enheter med riktig muspekare
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const ease = reducedMotion ? 1 : EASE; // 1 = ingen eftersläpning

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    let hasMoved = false;

    const tick = () => {
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;

      // Loopen körs bara medan glow:en är på väg ikapp, inte konstant
      if (Math.abs(targetX - x) > 0.1 || Math.abs(targetY - y) > 0.1) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;

      // Första rörelsen: hoppa direkt dit, så den inte glider in från hörnet
      if (!hasMoved) {
        x = targetX;
        y = targetY;
        hasMoved = true;
      }

      el.dataset.visible = "true";
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // relatedTarget === null betyder att musen lämnat fönstret
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) el.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className={styles.glow} aria-hidden="true" />;
};
