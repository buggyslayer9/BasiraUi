/**
 * BasiraUI Theming Utilities
 * 
 * Provides runtime theme generation, a styled() HOC, and design system hooks.
 */

import * as React from "react"
import { cn } from "./utils"

export type ThemeVariables = {
  background?: string
  foreground?: string
  card?: string
  cardForeground?: string
  popover?: string
  popoverForeground?: string
  primary?: string
  primaryForeground?: string
  secondary?: string
  secondaryForeground?: string
  muted?: string
  mutedForeground?: string
  accent?: string
  accentForeground?: string
  destructive?: string
  destructiveForeground?: string
  border?: string
  input?: string
  ring?: string
  radius?: string
}

/**
 * createTheme
 * Injects CSS variables dynamically at runtime into a specified DOM node or returns a style object.
 */
export function createTheme(name: string, variables: ThemeVariables) {
  const styles: React.CSSProperties = {}
  
  for (const [key, value] of Object.entries(variables)) {
    if (value) {
      // Convert camelCase (e.g. primaryForeground) to kebab-case (--primary-foreground)
      const cssVar = `--${key.replace(/([A-Z])/g, "-$1").toLowerCase()}`
      ;(styles as any)[cssVar] = value
    }
  }

  return {
    name,
    styles,
    applyToBody: () => {
      if (typeof document !== "undefined") {
        document.body.classList.add(`theme-${name}`)
        for (const [cssVar, val] of Object.entries(styles)) {
          document.documentElement.style.setProperty(cssVar, val as string)
        }
      }
    }
  }
}

/**
 * styled()
 * A lightweight styled-components alternative mapping directly to Tailwind classes or inline styles.
 */
export function styled<T extends React.ElementType>(
  Component: T,
  baseClassName: string | ((props: any) => string)
) {
  return React.forwardRef<any, React.ComponentPropsWithoutRef<T> & { className?: string }>(
    (props, ref) => {
      const { className, ...rest } = props as any
      const resolvedClassName = typeof baseClassName === "function" ? baseClassName(rest) : baseClassName

      return React.createElement(
        Component as any, 
        {
          ...rest,
          ref,
          className: cn(resolvedClassName, className)
        }
      )
    }
  ) as any
}

/**
 * useReducedMotion
 * Hook to detect if the user prefers reduced motion for accessibility
 */
export function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(mediaQuery.matches)
    
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener("change", listener)
    
    return () => mediaQuery.removeEventListener("change", listener)
  }, [])

  return reducedMotion
}
