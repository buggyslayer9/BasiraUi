import * as React from "react"
import { cn } from "@/lib/utils"

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6
  weight?: "normal" | "medium" | "semibold" | "bold" | "extrabold"
  align?: "left" | "center" | "right"
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, level = 2, weight = "bold", align, ...props }, ref) => {
    const Component = `h${level}` as React.ElementType
    
    return (
      <Component
        ref={ref}
        className={cn(
          "tracking-tight text-foreground",
          {
            "text-4xl md:text-5xl lg:text-6xl": level === 1,
            "text-3xl md:text-4xl": level === 2,
            "text-2xl md:text-3xl": level === 3,
            "text-xl md:text-2xl": level === 4,
            "text-lg md:text-xl": level === 5,
            "text-base md:text-lg": level === 6,
            
            "font-normal": weight === "normal",
            "font-medium": weight === "medium",
            "font-semibold": weight === "semibold",
            "font-bold": weight === "bold",
            "font-extrabold": weight === "extrabold",
            
            "text-left": align === "left",
            "text-center": align === "center",
            "text-right": align === "right",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Heading.displayName = "Heading"

export { Heading }
