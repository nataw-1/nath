"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type RevealTextProps = {
  lines: string[];
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right";
  triggerOnView?: boolean;
  as?: "span" | "div";
};

const directionOffset = {
  up: { y: "0.85em", x: 0 },
  down: { y: "-0.85em", x: 0 },
  left: { x: "0.8em", y: 0 },
  right: { x: "-0.8em", y: 0 },
} as const;

export default function RevealText({
  lines,
  className,
  delay = 0.12,
  stagger = 0.045,
  duration = 0.72,
  direction = "up",
  triggerOnView = false,
  as = "span",
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const Tag = as === "div" ? motion.div : motion.span;
  let wordIndex = 0;

  return (
    <Tag
      ref={ref as never}
      className={className}
      role="text"
      aria-label={lines.join(" ")}
    >
      {lines.map((line, lineIndex) => (
        <span className="reveal-text__line" key={`${lineIndex}-${line}`} aria-hidden="true">
          {line.split(/(\s+)/).map((part, partIndex) => {
            if (/^\s+$/.test(part)) return <span key={`${lineIndex}-space-${partIndex}`}>{part}</span>;
            const index = wordIndex++;
            const offset = directionOffset[direction];
            return (
              <span className="reveal-text__word" key={`${lineIndex}-${partIndex}`}>
                <motion.span
                  className="reveal-text__word-inner"
                  initial={reducedMotion ? false : { ...offset, opacity: 0, filter: "blur(5px)" }}
                  animate={reducedMotion || (!triggerOnView || inView) ? { x: 0, y: 0, opacity: 1, filter: "blur(0px)" } : { ...offset, opacity: 0, filter: "blur(5px)" }}
                  transition={reducedMotion ? { duration: 0 } : { duration, delay: delay + index * stagger, ease: [0.22, 1, 0.36, 1] }}
                >
                  {part}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
