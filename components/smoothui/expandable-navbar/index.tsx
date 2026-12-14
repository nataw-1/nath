"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import {
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

export interface ExpandableNavbarItem {
  id: string;
  label: ReactNode;
  panel: ReactNode;
  active?: boolean;
}

export interface ExpandableNavbarProps {
  className?: string;
  closeDelay?: number;
  openDelay?: number;
  items: ExpandableNavbarItem[];
  onOpenChange?: (id: string | null) => void;
  openId?: string | null;
  openOnHover?: boolean;
  width?: number | string;
}

const DEFAULT_CLOSE_DELAY = 180;
const DEFAULT_OPEN_DELAY = 110;
const SLIDE_DISTANCE = 14;
const HEIGHT_SPRING = { bounce: 0.05, duration: 0.28, type: "spring" as const };
const PANEL_TRANSITION = {
  duration: 0.18,
  ease: [0.645, 0.045, 0.355, 1] as [number, number, number, number],
};

export default function ExpandableNavbar({
  items,
  openId: controlledOpenId,
  onOpenChange,
  openOnHover = true,
  openDelay = DEFAULT_OPEN_DELAY,
  closeDelay = DEFAULT_CLOSE_DELAY,
  width = "auto",
  className,
}: ExpandableNavbarProps) {
  const shouldReduceMotion = useReducedMotion();
  const generatedId = useId();
  const navRef = useRef<HTMLElement | null>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const visiblePanelRef = useRef<HTMLDivElement>(null);
  const openTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const previousIndexRef = useRef(-1);

  const [internalOpenId, setInternalOpenId] = useState<string | null>(null);
  const [height, setHeight] = useState<number | "auto">(0);
  const [direction, setDirection] = useState(1);

  const isControlled = controlledOpenId !== undefined;
  const openId = isControlled ? controlledOpenId : internalOpenId;
  const activeIndex = items.findIndex((item) => item.id === openId);
  const activeItem = activeIndex >= 0 ? items[activeIndex] : null;
  const panelId = `expandable-navbar-${generatedId}-panel`;
  const activeTriggerId = activeItem
    ? `expandable-navbar-${generatedId}-trigger-${activeItem.id}`
    : undefined;

  const setOpenId = useCallback(
    (id: string | null) => {
      if (!isControlled) {
        setInternalOpenId(id);
      }
      onOpenChange?.(id);
    },
    [isControlled, onOpenChange]
  );

  const clearTimers = useCallback(() => {
    if (openTimeoutRef.current) {
      clearTimeout(openTimeoutRef.current);
      openTimeoutRef.current = null;
    }
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  useEffect(() => {
    if (activeIndex >= 0) {
      if (previousIndexRef.current >= 0) {
        setDirection(activeIndex > previousIndexRef.current ? 1 : -1);
      }
      previousIndexRef.current = activeIndex;
    }
  }, [activeIndex]);

  useLayoutEffect(() => {
    const measureNode = measureRef.current;
    if (!measureNode) return;

    const nextHeight = activeItem ? measureNode.scrollHeight : 0;
    setHeight((previousHeight) => {
      if (previousHeight === "auto" && visiblePanelRef.current) {
        const snapshot = visiblePanelRef.current.getBoundingClientRect();
        requestAnimationFrame(() => setHeight(nextHeight));
        return snapshot.height;
      }
      return nextHeight;
    });
  }, [activeItem]);

  const openFromFocus = useCallback(
    (id: string) => {
      clearTimers();
      setOpenId(id);
    },
    [clearTimers, setOpenId]
  );

  const handlePointerEnter = (id: string, event: PointerEvent<HTMLButtonElement>) => {
    if (!openOnHover || event.pointerType !== "mouse") return;
    clearTimers();
    if (openDelay <= 0) {
      setOpenId(id);
      return;
    }
    openTimeoutRef.current = setTimeout(() => {
      openTimeoutRef.current = null;
      setOpenId(id);
    }, openDelay);
  };

  const handlePanelPointerEnter = () => {
    clearTimers();
  };

  const handlePointerLeave = () => {
    if (!openOnHover) return;
    if (openTimeoutRef.current) {
      clearTimeout(openTimeoutRef.current);
      openTimeoutRef.current = null;
    }
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      closeTimeoutRef.current = null;
      setOpenId(null);
    }, closeDelay);
  };

  const handleItemClick = (id: string) => {
    clearTimers();
    setOpenId(openId === id ? null : id);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && openId !== null) {
      event.preventDefault();
      clearTimers();
      setOpenId(null);
    }
  };

  const handleBlurCapture = (event: FocusEvent<HTMLElement>) => {
    const nextFocused = event.relatedTarget as Node | null;
    if (!(nextFocused && navRef.current?.contains(nextFocused))) {
      clearTimers();
      setOpenId(null);
    }
  };

  useEffect(() => {
    if (!openId) return;

    const handlePointerDown = (event: globalThis.PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) {
        clearTimers();
        setOpenId(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [clearTimers, openId, setOpenId]);

  return (
    <nav
      aria-label="Expandable navigation"
      className={cn("expandable-navbar", className)}
      onBlurCapture={handleBlurCapture}
      onKeyDown={handleKeyDown}
      onPointerLeave={handlePointerLeave}
      ref={navRef}
      style={{ width }}
    >
      <ul className="expandable-navbar__list">
        {items.map((item) => {
          const isOpen = item.id === openId;
          const triggerId = `expandable-navbar-${generatedId}-trigger-${item.id}`;
          return (
            <li className="expandable-navbar__item" key={item.id}>
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                className={cn(
                  "expandable-navbar__trigger",
                  isOpen && "is-open",
                  item.active && "is-current"
                )}
                id={triggerId}
                onClick={() => handleItemClick(item.id)}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) {
                    openFromFocus(item.id);
                  }
                }}
                onPointerEnter={(event) => handlePointerEnter(item.id, event)}
                type="button"
              >
                <span className="expandable-navbar__label">{item.label}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn("expandable-navbar__chevron", isOpen && "is-open")}
                  size={13}
                  strokeWidth={1.8}
                />
              </button>
            </li>
          );
        })}
      </ul>

      <div aria-hidden="true" className="expandable-navbar__measure" ref={measureRef}>
        {activeItem ? <div className="expandable-navbar__panel-content">{activeItem.panel}</div> : null}
      </div>

      <motion.div
        animate={{ height: shouldReduceMotion ? (activeItem ? "auto" : 0) : height }}
        className={cn("expandable-navbar__panel-clip", activeItem && "is-open")}
        onPointerEnter={handlePanelPointerEnter}
        initial={false}
        onAnimationComplete={() => {
          if (activeItem) setHeight("auto");
        }}
        transition={shouldReduceMotion ? { duration: 0 } : HEIGHT_SPRING}
      >
        <div
          aria-hidden={!activeItem}
          aria-labelledby={activeTriggerId}
          className="expandable-navbar__panel-region"
          id={panelId}
          ref={visiblePanelRef}
          role="region"
        >
          <AnimatePresence custom={direction} initial={false} mode="wait">
            {activeItem ? (
              <motion.div
                animate={{ opacity: 1, x: 0 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0, transition: { duration: 0 } }
                    : { opacity: 0, x: direction * -SLIDE_DISTANCE }
                }
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction * SLIDE_DISTANCE }
                }
                key={activeItem.id}
                transition={shouldReduceMotion ? { duration: 0 } : PANEL_TRANSITION}
              >
                <div className="expandable-navbar__panel-content">{activeItem.panel}</div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </motion.div>
    </nav>
  );
}
