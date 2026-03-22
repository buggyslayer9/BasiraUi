import * as React from "react"
import { cn } from "@/lib/utils"

export interface AspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  ratio?: number
}

export const AspectRatio = React.forwardRef<HTMLDivElement, AspectRatioProps>(
  ({ className, ratio = 1, children, ...props }, ref) => {
    return (
      <div 
        ref={ref} 
        className={cn("relative w-full", className)}
        {...props}
      >
        <div style={{ paddingBottom: `${100 / ratio}%` }} />
        <div className="absolute inset-0 flex items-center justify-center">
          {children}
        </div>
      </div>
    )
  }
)
AspectRatio.displayName = "AspectRatio"
