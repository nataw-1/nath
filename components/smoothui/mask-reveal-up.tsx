"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export interface MaskRevealUpProps {
  children?: string;
  lines?: string[];
  className?: string;
  delay?: number;
  stagger?: number;
  triggerOnView?: boolean;
  as?: "span" | "div";
}

export default function MaskRevealUp({ children, lines, className, delay = 0, stagger = 0.09, triggerOnView = false, as = "span" }: MaskRevealUpProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const content = lines ?? (children ?? "").split("\n");
  const fullText = content.join(" ");
  const reveal = reducedMotion || !triggerOnView || inView;
  const Tag = as === "div" ? motion.div : motion.span;

  return (
    <Tag ref={ref as never} aria-label={fullText} role="text" className={className}>
      {content.map((line, index) => (
        <span key={`${index}-${line}`} aria-hidden="true" className="mask-reveal-up__line">
          <motion.span
            className="mask-reveal-up__inner"
            initial={reducedMotion ? false : { y: "110%", opacity: 0, filter: "blur(7px)" }}
            animate={reveal ? { y: "0%", opacity: 1, filter: "blur(0px)" } : { y: "110%", opacity: 0, filter: "blur(7px)" }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.82, delay: delay + index * stagger, ease: [0.22, 1, 0.36, 1] }}
          >{line}</motion.span>
        </span>
      ))}
    </Tag>
  );
}
