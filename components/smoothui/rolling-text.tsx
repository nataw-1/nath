"use client";

import { useMemo, useRef, useState, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type Trigger = "mount" | "inView" | "hover" | "manual";

export interface RollingTextProps {
  text: string;
  className?: string;
  glyphs?: string;
  trigger?: Trigger;
  direction?: "up" | "down";
  duration?: number;
  stagger?: number;
  animate?: boolean;
}

function splitGraphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (part) => part.segment);
  }
  return Array.from(text);
}

export default function RollingText({
  text,
  className,
  glyphs,
  trigger = "mount",
  direction = "up",
  duration = 0.58,
  stagger = 0.014,
  animate = false,
}: RollingTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const characters = useMemo(() => splitGraphemes(text), [text]);
  const alphabet = useMemo(() => glyphs ? splitGraphemes(glyphs) : Array.from(new Set(characters)), [characters, glyphs]);
  const activated = trigger === "mount" || (trigger === "inView" && inView) || (trigger === "hover" && hovered) || (trigger === "manual" && animate);
  const startsFromRamp = trigger === "hover" || trigger === "manual";


  if (reducedMotion) return <span className={className}>{text}</span>;

  const handleMouseEnter = () => { if (trigger === "hover") setHovered(true); };
  const handleMouseLeave = () => { if (trigger === "hover") setHovered(false); };
  const handleFocus = () => { if (trigger === "hover") setHovered(true); };
  const handleBlur = () => { if (trigger === "hover") setHovered(false); };

  return (
    <span ref={ref} aria-label={text} className={className} role="text" tabIndex={trigger === "hover" ? 0 : undefined} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} onFocus={handleFocus} onBlur={handleBlur} style={{ display: "inline-flex", flexWrap: "wrap" }}>
      {characters.map((character, index) => {
        const targetIndex = Math.max(0, alphabet.indexOf(character));
        const startIndex = direction === "up" ? 0 : Math.max(0, alphabet.length - 1);
        const initialY = -startIndex;
        const finalY = direction === "up" ? -targetIndex : -(alphabet.length - 1 - targetIndex);
        const restingY = startsFromRamp ? finalY : initialY;
        return (
          <span key={`${index}-${character}`} aria-hidden="true" style={{ display: "inline-block", height: "1em", overflow: "hidden", verticalAlign: "top" }}>
            <motion.span
              animate={{ y: activated ? (startsFromRamp ? [`${initialY}em`, `${finalY}em`] : `${finalY}em`) : `${restingY}em` }}
              initial={{ y: `${restingY}em` }}
              style={{ display: "flex", flexDirection: "column", lineHeight: 1, whiteSpace: "pre" } as CSSProperties}
              transition={{ duration, delay: activated ? index * stagger : 0, ease: [0.22, 1, 0.36, 1] }}
            >
              {(direction === "up" ? alphabet : [...alphabet].reverse()).map((glyph, glyphIndex) => <span key={`${glyphIndex}-${glyph}`} style={{ height: "1em", lineHeight: 1 }}>{glyph}</span>)}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
