import * as React from "react"
import { cn } from "@/lib/utils"

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  as?: React.ElementType
  size?: "xs" | "sm" | "base" | "lg" | "xl"
  weight?: "normal" | "medium" | "semibold" | "bold"
  align?: "left" | "center" | "right" | "justify"
  color?: "default" | "muted" | "primary" | "destructive"
}

const Text = React.forwardRef<HTMLParagraphElement, TextProps>(
  ({ className, as: Component = "p", size = "base", weight = "normal", align, color = "default", ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={cn(
          {
            "text-xs": size === "xs",
            "text-sm": size === "sm",
            "text-base": size === "base",
            "text-lg": size === "lg",
            "text-xl": size === "xl",
            
            "font-normal": weight === "normal",
            "font-medium": weight === "medium",
            "font-semibold": weight === "semibold",
            "font-bold": weight === "bold",
            
            "text-left": align === "left",
            "text-center": align === "center",
            "text-right": align === "right",
            "text-justify": align === "justify",
            
            "text-foreground": color === "default",
            "text-muted-foreground": color === "muted",
            "text-primary": color === "primary",
            "text-destructive": color === "destructive",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Text.displayName = "Text"

export { Text }
