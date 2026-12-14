"use client";

import { animate } from "animejs";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

export function Reveal({ children, className, delay = 0, direction = "up" }: Readonly<{ children: ReactNode; className?: string; delay?: number; direction?: "up" | "left" | "right" }>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const offset = direction === "left" ? -18 : direction === "right" ? 18 : 16;
    let animation: ReturnType<typeof animate> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || animation) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        element.classList.add("is-revealed");
        observer.disconnect();
        return;
      }
      element.classList.add("is-revealed");
      animation = animate(element, {
        opacity: [0, 1],
        translateX: direction === "up" ? [0, 0] : [offset, 0],
        translateY: direction === "up" ? [offset, 0] : [0, 0],
        scale: [0.965, 1],
        rotateX: direction === "up" ? ["3deg", "0deg"] : ["0deg", "0deg"],
        duration: 760,
        delay: Math.min(delay * 1000, 480),
        ease: "outExpo",
      });
      observer.disconnect();
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => { observer.disconnect(); animation?.revert(); };
  }, [delay, direction]);

  return <div ref={ref} className={["reveal-motion", className].filter(Boolean).join(" ")}>{children}</div>;
}
