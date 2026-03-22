import * as React from "react"
import { cn } from "@/lib/utils"

export interface TimelineItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode
  description?: React.ReactNode
  time?: React.ReactNode
  isActive?: boolean
}

export const TimelineItem = React.forwardRef<HTMLDivElement, TimelineItemProps>(
  ({ className, title, description, time, isActive, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("relative flex gap-4 pb-8", className)} {...props}>
        <div className="flex flex-col items-center">
          <div
            className={cn(
              "z-10 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2",
              isActive ? "border-primary bg-primary" : "border-muted-foreground bg-background"
            )}
          />
          <div className="absolute left-2 top-4 bottom-0 w-[2px] -translate-x-1/2 bg-border last:hidden" />
        </div>
        <div className="flex flex-col gap-1 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
            <h3 className={cn("font-semibold leading-none", isActive ? "text-foreground" : "text-muted-foreground")}>{title}</h3>
            {time && <time className="text-sm text-muted-foreground">{time}</time>}
          </div>
          {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
          {children && <div className="mt-2">{children}</div>}
        </div>
      </div>
    )
  }
)
TimelineItem.displayName = "TimelineItem"

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Timeline = React.forwardRef<HTMLDivElement, TimelineProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("px-2", className)} {...props}>
        {children}
      </div>
    )
  }
)
Timeline.displayName = "Timeline"
