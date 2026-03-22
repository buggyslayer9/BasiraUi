import * as React from "react"
import { cn } from "@/lib/utils"

export interface BoxProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean
}

const Box = React.forwardRef<HTMLDivElement, BoxProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("box-border", className)}
        {...props}
      />
    )
  }
)
Box.displayName = "Box"

export { Box }
