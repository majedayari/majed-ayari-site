"use client";

import { useEffect, useState } from "react";

/** Texte rotatif du header, comme .kzh-rot du clone : fondu + décalage de 6 px toutes les 2,8 s.
 *  Sans JavaScript, ou avec prefers-reduced-motion, la première phrase reste affichée. */
export function HeroRotator({ phrases }: { phrases: string[] }) {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    if (phrases.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap: ReturnType<typeof setTimeout>;
    const tick = setInterval(() => {
      setShown(false);
      swap = setTimeout(() => {
        setI((n) => (n + 1) % phrases.length);
        setShown(true);
      }, 280);
    }, 2800);
    return () => {
      clearInterval(tick);
      clearTimeout(swap);
    };
  }, [phrases]);

  return (
    <strong className="kzh-rot" aria-live="off">
      <span style={{ opacity: shown ? 1 : 0, transform: shown ? "none" : "translateY(6px)" }}>{phrases[i]}</span>
    </strong>
  );
}
