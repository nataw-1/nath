"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import type { KeyboardEvent } from "react";
import { useEffect, useId, useRef, useState } from "react";

export type HoverExpandOrientation = "horizontal" | "vertical";

export interface HoverExpandItem {
  alt?: string;
  description?: string;
  id: string;
  image?: string;
  title: string;
}

export interface HoverExpandProps {
  activeIndex?: number;
  ariaLabel?: string;
  className?: string;
  collapsedFlex?: number;
  expandedFlex?: number;
  items: HoverExpandItem[];
  onActiveIndexChange?: (index: number) => void;
  orientation?: HoverExpandOrientation;
  showLabelsWhenCollapsed?: boolean;
}

const DEFAULT_EXPANDED_FLEX = 4;
const DEFAULT_COLLAPSED_FLEX = 1;
const LABEL_ROTATION = -90;

const HoverExpand = ({
  items,
  orientation = "horizontal",
  activeIndex: activeIndexProp,
  onActiveIndexChange,
  ariaLabel = "Expandable image panels",
  expandedFlex = DEFAULT_EXPANDED_FLEX,
  collapsedFlex = DEFAULT_COLLAPSED_FLEX,
  showLabelsWhenCollapsed = true,
  className,
}: HoverExpandProps) => {
  const shouldReduceMotion = useReducedMotion();
  const generatedId = useId();
  const [internalActive, setInternalActive] = useState(0);
  const isControlled = activeIndexProp !== undefined;
  const activeIndex = isControlled ? activeIndexProp : internalActive;
  const [isHoverDevice, setIsHoverDevice] = useState(false);
  const [isNarrow, setIsNarrow] = useState(false);
  const panelRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const narrowQuery = window.matchMedia("(max-width: 680px)");
    const updateHover = () => setIsHoverDevice(hoverQuery.matches);
    const updateNarrow = () => setIsNarrow(narrowQuery.matches);
    updateHover();
    updateNarrow();
    hoverQuery.addEventListener("change", updateHover);
    narrowQuery.addEventListener("change", updateNarrow);
    return () => {
      hoverQuery.removeEventListener("change", updateHover);
      narrowQuery.removeEventListener("change", updateNarrow);
    };
  }, []);

  const effectiveOrientation = isNarrow || shouldReduceMotion ? "vertical" : orientation;
  const isHorizontal = effectiveOrientation === "horizontal";

  const setActive = (index: number) => {
    if (!isControlled) setInternalActive(index);
    onActiveIndexChange?.(index);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const nextKey = isHorizontal ? "ArrowRight" : "ArrowDown";
    const prevKey = isHorizontal ? "ArrowLeft" : "ArrowUp";

    if (event.key === nextKey && items.length > 0) {
      event.preventDefault();
      const next = (index + 1) % items.length;
      setActive(next);
      panelRefs.current[next]?.focus();
    } else if (event.key === prevKey && items.length > 0) {
      event.preventDefault();
      const previous = (index - 1 + items.length) % items.length;
      setActive(previous);
      panelRefs.current[previous]?.focus();
    }
  };

  return (
    <div
      aria-label={ariaLabel}
      className={cn(
        "hover-expand-panels",
        isHorizontal ? "hover-expand-panels--horizontal" : "hover-expand-panels--vertical",
        className
      )}
      role="group"
    >
      {items.map((item, index) => {
        const isActive = index === activeIndex;
        const shouldShowLabel = isActive || showLabelsWhenCollapsed;
        const descriptionId = `${generatedId}-description-${item.id}`;

        return (
          <motion.button
            animate={{ flexGrow: isActive ? expandedFlex : collapsedFlex }}
            aria-describedby={item.description ? descriptionId : undefined}
            aria-label={item.title}
            aria-pressed={isActive}
            className="hover-expand-panel"
            data-panel={item.id}
            key={item.id}
            onClick={() => {
              if (!isHoverDevice) setActive(index);
            }}
            onFocus={() => setActive(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            onMouseEnter={() => {
              if (isHoverDevice) setActive(index);
            }}
            ref={(element) => {
              panelRefs.current[index] = element;
            }}
            style={{ flexBasis: 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { bounce: 0.08, duration: 0.32, type: "spring" }
            }
            type="button"
          >
            {item.image ? (
              <img
                alt={item.alt ?? ""}
                className="hover-expand-panel__image"
                draggable={false}
                src={item.image}
              />
            ) : null}
            <span aria-hidden="true" className="hover-expand-panel__wash" />
            <motion.span
              animate={{ opacity: shouldShowLabel ? 1 : 0 }}
              className="hover-expand-panel__caption"
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { bounce: 0.08, duration: 0.28, type: "spring" }
              }
            >
              <motion.span
                animate={{ rotate: !shouldReduceMotion && isHorizontal && !isActive ? LABEL_ROTATION : 0 }}
                className={cn("hover-expand-panel__caption-content", isHorizontal && !isActive && "is-collapsed")}
                style={{ transformOrigin: "left bottom" }}
                transition={shouldReduceMotion ? { duration: 0 } : { bounce: 0.08, duration: 0.28, type: "spring" }}
              >
                <span className="hover-expand-panel__title">{item.title}</span>
                {item.description ? (
                  <motion.span
                    animate={{
                      height: isActive ? "auto" : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    className="hover-expand-panel__description"
                    id={descriptionId}
                    transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2 }}
                  >
                    {item.description}
                  </motion.span>
                ) : null}
              </motion.span>
            </motion.span>
          </motion.button>
        );
      })}
    </div>
  );
};

export default HoverExpand;
