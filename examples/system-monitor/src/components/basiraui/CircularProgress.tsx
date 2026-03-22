import * as React from "react"
import { cn } from "@/lib/utils"

export interface CircularProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number
  max?: number
  size?: number
  strokeWidth?: number
}

export const CircularProgress = React.forwardRef<HTMLDivElement, CircularProgressProps>(
  ({ className, value, max = 100, size = 40, strokeWidth = 4, ...props }, ref) => {
    const isIndeterminate = value === undefined
    const radius = (size - strokeWidth) / 2
    const circumference = radius * 2 * Math.PI
    const offset = isIndeterminate ? 0 : circumference - (value / max) * circumference

    return (
      <div
        ref={ref}
        className={cn("relative inline-flex items-center justify-center", className)}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={isIndeterminate ? undefined : value}
        style={{ width: size, height: size }}
        {...props}
      >
        <svg
          className={cn("absolute inset-0", isIndeterminate && "animate-spin")}
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            className="text-muted/20"
            strokeWidth={strokeWidth}
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
          />
          <circle
            className={cn("text-primary transition-all duration-300 ease-in-out")}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r={radius}
            cx={size / 2}
            cy={size / 2}
            style={isIndeterminate ? { strokeDashoffset: circumference * 0.25 } : undefined}
          />
        </svg>
      </div>
    )
  }
)
CircularProgress.displayName = "CircularProgress"
