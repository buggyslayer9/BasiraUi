import * as React from "react"
import { cn } from "@/lib/utils"

export interface StepProps {
  title: React.ReactNode
  description?: React.ReactNode
  isActive?: boolean
  isCompleted?: boolean
}

export interface StepsProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: StepProps[]
  currentStep: number
  orientation?: "horizontal" | "vertical"
}

export const Steps = React.forwardRef<HTMLDivElement, StepsProps>(
  ({ className, steps, currentStep, orientation = "horizontal", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "flex",
          orientation === "horizontal" ? "flex-row items-center w-full" : "flex-col",
          className
        )}
        {...props}
      >
        {steps.map((step, index) => {
          const isActive = index === currentStep
          const isCompleted = index < currentStep

          return (
            <div
              key={index}
              className={cn(
                "group relative flex",
                orientation === "horizontal" ? "flex-1 items-center" : "flex-col pb-8 last:pb-0"
              )}
            >
              <div className={cn("flex items-center", orientation === "horizontal" ? "" : "flex-col")}>
                {/* Step Circle */}
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : isCompleted
                      ? "border-primary bg-primary/20 text-primary"
                      : "border-muted-foreground bg-background text-muted-foreground"
                  )}
                >
                  {isCompleted ? "✓" : index + 1}
                </span>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "transition-colors",
                      orientation === "horizontal"
                        ? "h-[2px] w-full mx-4 flex-1"
                        : "w-[2px] h-full absolute top-8 left-4 -ml-px mt-2",
                      isCompleted ? "bg-primary" : "bg-border"
                    )}
                  />
                )}
              </div>

              {/* Labels */}
              <div className={cn(
                "mt-2",
                orientation === "horizontal" ? "absolute top-8 left-0 text-center w-32 -ml-12" : "ml-4 mt-0 absolute top-1 left-8"
              )}>
                <p className={cn("text-sm font-medium", isActive ? "text-foreground" : "text-muted-foreground")}>
                  {step.title}
                </p>
                {step.description && (
                  <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                )}
              </div>
            </div>
          )
        })}
      </div>
    )
  }
)
Steps.displayName = "Steps"
