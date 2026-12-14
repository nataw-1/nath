"use client"

import React, { useMemo, type ComponentPropsWithoutRef } from "react"
import { motion, useReducedMotion, type MotionProps } from "motion/react"

import { cn } from "@/lib/utils"

export function AnimatedListItem({
  children,
  delay = 0,
  reduceMotion = false,
}: {
  children: React.ReactNode
  delay?: number
  reduceMotion?: boolean
}) {
  const animations: MotionProps = reduceMotion
    ? {
        initial: false,
        animate: { y: 0, scale: 1, opacity: 1 },
        transition: { duration: 0 },
      }
    : {
        initial: { y: 8, scale: 0.985, opacity: 1 },
        animate: { y: 0, scale: 1, opacity: 1 },
        transition: { type: "spring", stiffness: 350, damping: 40, delay },
      }

  return (
    <motion.div {...animations} layout className="mx-auto w-full">
      {children}
    </motion.div>
  )
}

export interface AnimatedListProps extends ComponentPropsWithoutRef<"div"> {
  children: React.ReactNode
  delay?: number
}

export const AnimatedList = React.memo(
  ({ children, className, delay = 1000, ...props }: AnimatedListProps) => {
    const prefersReducedMotion = useReducedMotion()
    const childrenArray = useMemo(
      () => React.Children.toArray(children),
      [children]
    )

    return (
      <div
        className={cn("flex flex-col items-center gap-4", className)}
        {...props}
      >
        {childrenArray.map((item, index) => (
          <AnimatedListItem
            key={(item as React.ReactElement).key}
            delay={prefersReducedMotion ? 0 : (delay * index) / 1000}
            reduceMotion={Boolean(prefersReducedMotion)}
          >
            {item}
          </AnimatedListItem>
        ))}
      </div>
    )
  }
)

AnimatedList.displayName = "AnimatedList"
