import * as React from "react"
import { cn } from "@/lib/utils"
import { Flex } from "./Flex"

export type CenterProps = React.HTMLAttributes<HTMLDivElement>

const Center = React.forwardRef<HTMLDivElement, CenterProps>(
  ({ className, ...props }, ref) => {
    return (
      <Flex
        ref={ref}
        align="center"
        justify="center"
        className={cn("", className)}
        {...props}
      />
    )
  }
)
Center.displayName = "Center"

export { Center }
