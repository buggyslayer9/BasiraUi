"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { HTMLMotionProps } from "framer-motion"
import { useReducedMotion } from "@/lib/theme"

export interface AnimationProps extends HTMLMotionProps<"div"> {
  isVisible?: boolean
  duration?: number
  delay?: number
}

// 1. Fade
export const Fade = React.forwardRef<HTMLDivElement, AnimationProps>(
  ({ isVisible = true, duration = 0.3, delay = 0, children, ...props }, ref) => {
    const prefersReducedMotion = useReducedMotion()
    
    return (
      <AnimatePresence>
        {isVisible && (
          <motion.div
            ref={ref}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : duration, delay }}
            {...props}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    )
  }
)
Fade.displayName = "Fade"

// 2. Slide
export const Slide = React.forwardRef<HTMLDivElement, AnimationProps & { direction?: "up" | "down" | "left" | "right", offset?: number }>(
  ({ isVisible = true, direction = "up", offset = 20, duration = 0.3, delay = 0, children, ...props }, ref) => {
    const prefersReducedMotion = useReducedMotion()
    
    const getInitialVars = () => {
      if (prefersReducedMotion) return { opacity: 0 }
      switch (direction) {
        case "up": return { opacity: 0, y: offset }
        case "down": return { opacity: 0, y: -offset }
        case "left": return { opacity: 0, x: offset }
        case "right": return { opacity: 0, x: -offset }
      }
    }
    
    const getExitVars = () => {
      if (prefersReducedMotion) return { opacity: 0 }
      switch (direction) {
        case "up": return { opacity: 0, y: offset }
        case "down": return { opacity: 0, y: -offset }
        case "left": return { opacity: 0, x: offset }
        case "right": return { opacity: 0, x: -offset }
      }
    }

    return (
      <AnimatePresence>
        {isVisible && (
          <motion.div
            ref={ref}
            initial={getInitialVars()}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={getExitVars()}
            transition={{ duration: prefersReducedMotion ? 0.01 : duration, delay, ease: "easeOut" }}
            {...props}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    )
  }
)
Slide.displayName = "Slide"

// 3. Scale
export const Scale = React.forwardRef<HTMLDivElement, AnimationProps & { initialScale?: number }>(
  ({ isVisible = true, initialScale = 0.95, duration = 0.2, delay = 0, children, ...props }, ref) => {
    const prefersReducedMotion = useReducedMotion()

    return (
      <AnimatePresence>
        {isVisible && (
          <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : initialScale }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : initialScale }}
            transition={{ duration: prefersReducedMotion ? 0.01 : duration, delay, ease: "easeOut" }}
            {...props}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    )
  }
)
Scale.displayName = "Scale"

// 4. Collapse
export const Collapse = React.forwardRef<HTMLDivElement, AnimationProps>(
  ({ isVisible = true, duration = 0.3, delay = 0, children, ...props }, ref) => {
    const prefersReducedMotion = useReducedMotion()

    return (
      <AnimatePresence initial={false}>
        {isVisible && (
          <motion.div
            ref={ref}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : duration, delay, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
            {...props}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    )
  }
)
Collapse.displayName = "Collapse"
