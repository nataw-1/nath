"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";
import { useRef } from "react";

export function HomeScrollStage({ children }: Readonly<{ children: ReactNode }>) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const progress = useTransform(scrollYProgress, [0, 0.78], [0, 1], { clamp: true });

  return (
    <div className="home-scroll-stage" ref={ref}>
      {children}
      <div className="home-scroll-stage__handoff" aria-hidden="true">
        <div className="home-scroll-stage__labels">
          <span>01 / SELECTED WORKS</span>
          <span>Scroll to enter</span>
        </div>
        <div className="home-scroll-stage__track">
          <motion.span style={{ scaleX: reducedMotion ? 0 : progress }} />
        </div>
      </div>
    </div>
  );
}
