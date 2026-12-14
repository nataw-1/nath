"use client";

import { animate, scrambleText } from "animejs";
import { useEffect, useRef } from "react";

export function HeroWord() {
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = word.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const original = element.textContent ?? "next.";
    const animation = animate(element, {
      text: scrambleText({ text: original, chars: "A-Z0-9", ease: "outQuad", seed: 17, settleDuration: 360 }),
      duration: 1050,
      delay: 220,
      ease: "outQuad",
    });
    return () => { animation.revert(); };
  }, []);

  return <span ref={word} className="accent hero-word">next.</span>;
}
