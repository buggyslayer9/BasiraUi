import * as React from "react"
import { cn } from "@/lib/utils"

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number
  max?: number
  variant?: "default" | "blue" | "gold" | "red" | "purple"
}

const variantColors: Record<string, { bg: string; fill: string; shadow: string }> = {
  default: { bg: "#e5e5e5", fill: "#58CC02", shadow: "#46a302" },
  blue: { bg: "#e5e5e5", fill: "#1CB0F6", shadow: "#1899D6" },
  gold: { bg: "#e5e5e5", fill: "#FFC800", shadow: "#E5B400" },
  red: { bg: "#e5e5e5", fill: "#FF4B4B", shadow: "#EA2B2B" },
  purple: { bg: "#e5e5e5", fill: "#CE82FF", shadow: "#B366E2" },
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = 0, max = 100, variant = "default", ...props }, ref) => {
    const pct = Math.min(100, Math.max(0, (value / max) * 100))
    const colors = variantColors[variant] || variantColors.default

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className={cn(
          "relative h-5 w-full overflow-hidden rounded-full",
          className
        )}
        style={{ backgroundColor: colors.bg }}
        {...props}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${pct}%`,
            backgroundColor: colors.fill,
            borderBottom: `3px solid ${colors.shadow}`,
          }}
        />
      </div>
    )
  }
)
Progress.displayName = "Progress"

export { Progress }
