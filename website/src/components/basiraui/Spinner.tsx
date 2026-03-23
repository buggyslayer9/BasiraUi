import * as React from "react"
import { cn } from "@/lib/utils"

interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg"
  color?: "default" | "blue" | "white"
}

const sizeClasses = {
  sm: "h-5 w-5 border-2",
  md: "h-8 w-8 border-[3px]",
  lg: "h-12 w-12 border-4",
}

const colorClasses = {
  default: "border-border border-t-[#58CC02]",
  blue: "border-border border-t-[#1CB0F6]",
  white: "border-white/30 border-t-white",
}

const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ className, size = "md", color = "default", ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      aria-label="Loading"
      className={cn(
        "inline-block rounded-full animate-spin",
        sizeClasses[size],
        colorClasses[color],
        className
      )}
      style={{ animationName: "duo-spin", animationDuration: "0.6s", animationTimingFunction: "linear", animationIterationCount: "infinite" }}
      {...props}
    />
  )
)
Spinner.displayName = "Spinner"

export { Spinner }
