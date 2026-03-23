import * as React from "react"
import { cn } from "@/lib/utils"
import { Box, type BoxProps } from "./Box"

export interface FlexProps extends BoxProps {
  direction?: "row" | "column" | "row-reverse" | "column-reverse"
  align?: "start" | "center" | "end" | "stretch" | "baseline"
  justify?: "start" | "center" | "end" | "between" | "around" | "evenly"
  wrap?: "nowrap" | "wrap" | "wrap-reverse"
  gap?: string | number
}

const Flex = React.forwardRef<HTMLDivElement, FlexProps>(
  ({ className, direction = "row", align, justify, wrap, gap, style, ...props }, ref) => {
    return (
      <Box
        ref={ref}
        className={cn(
          "flex",
          {
            "flex-row": direction === "row",
            "flex-col": direction === "column",
            "flex-row-reverse": direction === "row-reverse",
            "flex-col-reverse": direction === "column-reverse",
            
            "items-start": align === "start",
            "items-center": align === "center",
            "items-end": align === "end",
            "items-stretch": align === "stretch",
            "items-baseline": align === "baseline",
            
            "justify-start": justify === "start",
            "justify-center": justify === "center",
            "justify-end": justify === "end",
            "justify-between": justify === "between",
            "justify-around": justify === "around",
            "justify-evenly": justify === "evenly",
            
            "flex-nowrap": wrap === "nowrap",
            "flex-wrap": wrap === "wrap",
            "flex-wrap-reverse": wrap === "wrap-reverse",
          },
          className
        )}
        style={{
          gap: typeof gap === "number" ? `${gap * 0.25}rem` : gap,
          ...style,
        }}
        {...props}
      />
    )
  }
)
Flex.displayName = "Flex"

export { Flex }
