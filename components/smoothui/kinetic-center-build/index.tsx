"use client";

import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

export interface KineticCenterBuildProps {
  className?: string;
  /** Interval between completed phrases, in milliseconds. */
  interval?: number;
  phrases: string[];
}

const BUILD_EASE = [0.2, 0.8, 0.2, 1] as const;
const EXIT_EASE = [0.4, 0, 0.2, 1] as const;

export default function KineticCenterBuild({
  phrases,
  className = "",
  interval = 2500,
}: KineticCenterBuildProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { amount: 0.25, once: true });
  const shouldReduceMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [wordCount, setWordCount] = useState(1);
  const [exiting, setExiting] = useState(false);

  const currentPhrase = phrases[phraseIndex] ?? phrases[0] ?? "";
  const words = currentPhrase.trim().split(/\s+/u).filter(Boolean);

  useEffect(() => {
    if (!isInView || phrases.length === 0) return;

    if (shouldReduceMotion) {
      if (phrases.length < 2) return;
      const holdId = setTimeout(() => {
        setPhraseIndex((previous) => (previous + 1) % phrases.length);
      }, interval);
      return () => clearTimeout(holdId);
    }

    setWordCount(1);
    setExiting(false);

    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let index = 1; index < words.length; index += 1) {
      timers.push(
        setTimeout(() => setWordCount(index + 1), index * 430)
      );
    }

    if (phrases.length > 1) {
      const totalBuild = Math.max(0, (words.length - 1) * 430 + 340);
      timers.push(
        setTimeout(() => {
          setExiting(true);
          timers.push(
            setTimeout(() => {
              setPhraseIndex((previous) => (previous + 1) % phrases.length);
              setWordCount(1);
              setExiting(false);
            }, 480)
          );
        }, totalBuild + interval)
      );
    }

    return () => timers.forEach(clearTimeout);
  }, [interval, isInView, phrases.length, shouldReduceMotion, words.length]);

  const visibleWords = shouldReduceMotion || !isInView ? words : words.slice(0, wordCount);
  const restingAnimate = shouldReduceMotion
    ? { opacity: 1 }
    : { filter: "blur(0px)", opacity: 1, scale: 1, x: 0, y: 0 };
  const exitAnimate = {
    filter: "blur(2.5px)",
    opacity: 0,
    transition: { duration: 0.26, ease: EXIT_EASE },
    y: -6,
  };

  return (
    <>
      <span
        aria-hidden="true"
        className={cn("flex flex-wrap items-center justify-center", className)}
        ref={containerRef}
        style={{ columnGap: "0.22em", rowGap: "0.08em" }}
      >
        <AnimatePresence mode="popLayout">
          {visibleWords.map((word, index) => (
            <motion.span
              animate={exiting ? exitAnimate : restingAnimate}
              initial={
                shouldReduceMotion || !isInView
                  ? { opacity: 1 }
                  : {
                      filter: "blur(3.5px)",
                      opacity: 0,
                      scale: 0.992,
                      x: 88,
                      y: 6,
                    }
              }
              key={`${phraseIndex}-${index}`}
              layout
              style={{ display: "inline-block" }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: index === 0 ? 0.34 : 0.43,
                      ease: BUILD_EASE,
                      layout: { duration: 0.43, ease: BUILD_EASE },
                    }
              }
            >
              {word}
            </motion.span>
          ))}
        </AnimatePresence>
      </span>
      <span aria-atomic="true" aria-live="polite" className="sr-only">
        {currentPhrase}
      </span>
    </>
  );
}
