import * as React from "react"
import { cn } from "@/lib/utils"

export interface WindowControlsProps extends React.HTMLAttributes<HTMLDivElement> {
  platform?: "mac" | "windows" | "linux"
  onMinimize?: () => void
  onMaximize?: () => void
  onClose?: () => void
}

export const WindowControls = React.forwardRef<HTMLDivElement, WindowControlsProps>(
  ({ className, platform = "mac", onMinimize, onMaximize, onClose, ...props }, ref) => {
    if (platform === "mac") {
      return (
        <div ref={ref} className={cn("flex items-center gap-2", className)} {...props}>
          <button
            onClick={onClose}
            className="flex h-3 w-3 items-center justify-center rounded-full bg-red-500 hover:bg-red-600 focus:outline-none"
            aria-label="Close"
          />
          <button
            onClick={onMinimize}
            className="flex h-3 w-3 items-center justify-center rounded-full bg-yellow-400 hover:bg-yellow-500 focus:outline-none"
            aria-label="Minimize"
          />
          <button
            onClick={onMaximize}
            className="flex h-3 w-3 items-center justify-center rounded-full bg-green-500 hover:bg-green-600 focus:outline-none"
            aria-label="Maximize"
          />
        </div>
      )
    }

    // Windows style
    return (
      <div ref={ref} className={cn("flex items-center", className)} {...props}>
        <button
          onClick={onMinimize}
          className="flex h-8 w-11 items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none"
          aria-label="Minimize"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <rect x="0" y="5" width="10" height="1" />
          </svg>
        </button>
        <button
          onClick={onMaximize}
          className="flex h-8 w-11 items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground focus:outline-none"
          aria-label="Maximize"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <path d="M1,1v8h8V1H1z M9,8.5H1.5v-7H9V8.5z M3,3h4v4H3V3z" />
          </svg>
        </button>
        <button
          onClick={onClose}
          className="flex h-8 w-11 items-center justify-center text-muted-foreground hover:bg-red-500 hover:text-background focus:outline-none"
          aria-label="Close"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <path d="M10,1L9,0L5,4L1,0L0,1l4,4l-4,4l1,1l4-4l4,4l1-1l-4-4L10,1z" />
          </svg>
        </button>
      </div>
    )
  }
)
WindowControls.displayName = "WindowControls"
