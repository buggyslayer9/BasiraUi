import * as React from "react"
import { cn } from "@/lib/utils"
import { WindowControls } from "./WindowControls"

export interface TitleBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode
  platform?: "mac" | "windows" | "linux"
  showControls?: boolean
}

export const TitleBar = React.forwardRef<HTMLDivElement, TitleBarProps>(
  ({ className, title, platform = "mac", showControls = true, children, ...props }, ref) => {
    const isMac = platform === "mac"

    return (
      <div
        ref={ref}
        className={cn(
          "flex h-8 w-full items-center select-none bg-background border-b",
          // The CSS class below represents custom window drag regions in Electron/Tauri
          // "[-webkit-app-region:drag]", 
          className
        )}
        {...props}
      >
        {isMac && showControls && (
          <div className="px-4 [-webkit-app-region:no-drag]">
            <WindowControls platform="mac" />
          </div>
        )}
        
        <div className={cn(
          "flex flex-1 items-center text-xs font-medium text-muted-foreground px-2", 
          isMac ? "justify-center -ml-20" : "justify-start"
        )}>
          {title}
        </div>

        {children}

        {!isMac && showControls && (
          <div className="[-webkit-app-region:no-drag]">
            <WindowControls platform="windows" />
          </div>
        )}
      </div>
    )
  }
)
TitleBar.displayName = "TitleBar"
