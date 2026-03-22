import * as React from "react"
import { cn } from "@/lib/utils"

export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode
  value: React.ReactNode
  helpText?: React.ReactNode
  trend?: "up" | "down" | "neutral"
}

export const Stat = React.forwardRef<HTMLDivElement, StatProps>(
  ({ className, label, value, helpText, trend, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex flex-col rounded-lg border bg-card p-6 shadow-sm", className)}
        {...props}
      >
        <div className="text-sm font-medium text-muted-foreground">{label}</div>
        <div className="mt-2 flex items-baseline gap-2">
          <div className="text-3xl font-bold tracking-tight">{value}</div>
          {trend && (
            <div
              className={cn(
                "text-sm font-medium",
                trend === "up" && "text-emerald-500",
                trend === "down" && "text-destructive",
                trend === "neutral" && "text-muted-foreground"
              )}
            >
              {trend === "up" ? "↑" : trend === "down" ? "↓" : "−"}
            </div>
          )}
        </div>
        {helpText && <div className="mt-1 text-xs text-muted-foreground">{helpText}</div>}
      </div>
    )
  }
)
Stat.displayName = "Stat"
