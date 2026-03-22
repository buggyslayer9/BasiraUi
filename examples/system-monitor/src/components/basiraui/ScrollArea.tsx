import * as React from "react"
import { cn } from "@/lib/utils"

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "vertical" | "horizontal" | "both"
}

const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ className, orientation = "vertical", children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden",
          className
        )}
        {...props}
      >
        <div
          className={cn(
            "h-full w-full rounded-[inherit]",
            {
              "overflow-y-auto overflow-x-hidden": orientation === "vertical",
              "overflow-x-auto overflow-y-hidden": orientation === "horizontal",
              "overflow-auto": orientation === "both",
            }
          )}
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "var(--muted-foreground) transparent",
          }}
        >
          {children}
        </div>
      </div>
    )
  }
)
ScrollArea.displayName = "ScrollArea"

export { ScrollArea }
