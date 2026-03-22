import * as React from "react"
import { cn } from "@/lib/utils"

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  max?: number
}

export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ className, children, max, ...props }, ref) => {
    const childArray = React.Children.toArray(children)
    const visibleChildren = max ? childArray.slice(0, max) : childArray
    const surplus = max ? childArray.length - max : 0

    return (
      <div
        ref={ref}
        className={cn("flex flex-row-reverse justify-end -space-x-reverse space-x-2 [&>*]:-ml-2", className)}
        {...props}
      >
        {surplus > 0 && (
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-background bg-muted text-sm font-medium z-10 transition-transform hover:z-20">
            +{surplus}
          </div>
        )}
        {visibleChildren.map((child, index) => (
          <div
            key={index}
            className="relative z-0 transition-transform hover:z-20 hover:-translate-x-1"
          >
            {child}
          </div>
        )).reverse()}
      </div>
    )
  }
)
AvatarGroup.displayName = "AvatarGroup"
