import * as React from "react"
import { Monitor } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Menu as DropdownMenu,
  MenuContent as DropdownMenuContent,
  MenuItem as DropdownMenuItem,
  MenuTrigger as DropdownMenuTrigger,
  MenuSeparator as DropdownMenuSeparator
} from "@/components/basiraui/Menu"

export interface SystemTrayProps {
  icon?: React.ReactNode
  menuItems?: React.ReactNode
  className?: string
}

export function SystemTray({
  icon = <Monitor className="h-4 w-4" />,
  menuItems,
  className,
}: SystemTrayProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring",
            className
          )}
          aria-label="System Tray"
        >
          {icon}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 mt-2">
        {menuItems || (
          <>
            <DropdownMenuItem>Open BasiraUI</DropdownMenuItem>
            <DropdownMenuItem>Preferences</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Quit</DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
