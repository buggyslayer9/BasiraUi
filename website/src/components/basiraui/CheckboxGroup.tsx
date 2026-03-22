import * as React from "react"
import { cn } from "@/lib/utils"

export interface CheckboxGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical"
}

export const CheckboxGroup = React.forwardRef<HTMLDivElement, CheckboxGroupProps>(
  ({ className, orientation = "vertical", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex",
          orientation === "vertical" ? "flex-col space-y-2" : "flex-row space-x-4",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
CheckboxGroup.displayName = "CheckboxGroup"
