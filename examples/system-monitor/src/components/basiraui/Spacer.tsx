import * as React from "react"
import { cn } from "@/lib/utils"

export interface SpacerProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Fixed size of the spacer. If omitted, the spacer will flex to fill available space.
   */
  size?: number | string
  /**
   * Whether the spacer applies horizontally (width) or vertically (height).
   */
  horizontal?: boolean
}

export const Spacer = React.forwardRef<HTMLDivElement, SpacerProps>(
  ({ className, size, horizontal, ...props }, ref) => {
    const hasFixedSize = size !== undefined
    return (
      <div
        ref={ref}
        className={cn(
          hasFixedSize ? "flex-none" : "flex-1 block",
          className
        )}
        style={hasFixedSize ? {
          [horizontal ? "width" : "height"]: size,
          [horizontal ? "minWidth" : "minHeight"]: size,
          ...props.style,
        } : props.style}
        {...props}
      />
    )
  }
)
Spacer.displayName = "Spacer"
