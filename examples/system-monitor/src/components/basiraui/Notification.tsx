import * as React from "react"
import { Bell, X } from "lucide-react"

import { cn } from "@/lib/utils"

export interface NotificationProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode
  description?: React.ReactNode
  icon?: React.ReactNode
  time?: React.ReactNode
  onClose?: () => void
}

export const Notification = React.forwardRef<HTMLDivElement, NotificationProps>(
  ({ className, title, description, icon = <Bell className="h-5 w-5" />, time = "Now", onClose, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative flex w-full max-w-sm flex-col overflow-hidden rounded-xl border bg-background/80 p-4 shadow-lg backdrop-blur-xl sm:w-80",
          className
        )}
        {...props}
      >
        <div className="flex items-start gap-4">
          <div className="flexShrink-0 mt-1 text-primary">
            {icon}
          </div>
          <div className="flex-1 w-0">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold truncate text-foreground">{title}</p>
              <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">{time}</span>
            </div>
            {description && (
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                {description}
              </p>
            )}
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="absolute right-2 top-2 rounded-md p-1 opacity-0 transition-opacity hover:bg-muted group-hover:opacity-100 focus:opacity-100"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        )}
      </div>
    )
  }
)
Notification.displayName = "Notification"
