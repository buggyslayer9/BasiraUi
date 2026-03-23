import * as React from "react"
import { cn } from "@/lib/utils"
import { Flex } from "./Flex"
import type { FlexProps } from "./Flex"

export interface StackProps extends Omit<FlexProps, "direction"> {
  direction?: "row" | "column"
}

const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  ({ className, direction = "column", gap = 4, ...props }, ref) => {
    return (
      <Flex
        ref={ref}
        direction={direction}
        gap={gap}
        className={cn("", className)}
        {...props}
      />
    )
  }
)
Stack.displayName = "Stack"

export { Stack }
