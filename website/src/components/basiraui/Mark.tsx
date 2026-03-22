import * as React from "react"
import { cn } from "@/lib/utils"

export interface MarkProps extends React.HTMLAttributes<HTMLElement> {}

export const Mark = React.forwardRef<HTMLElement, MarkProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <mark
        ref={ref}
        className={cn(
          "bg-primary/20 text-foreground px-1 py-0.5 rounded-sm font-medium",
          className
        )}
        {...props}
      >
        {children}
      </mark>
    )
  }
)
Mark.displayName = "Mark"
