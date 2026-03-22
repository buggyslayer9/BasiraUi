import * as React from "react"
import { X } from "lucide-react"
import { Badge, type BadgeProps } from "./Badge"
import { cn } from "@/lib/utils"

export interface TagProps extends BadgeProps {
  onRemove?: () => void
}

function Tag({ className, children, onRemove, ...props }: TagProps) {
  return (
    <Badge className={cn("gap-1 pr-1", className)} {...props}>
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
          className="rounded-full outline-none ring-offset-background hover:bg-background/20 focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          <X className="h-3 w-3" />
          <span className="sr-only">Remove</span>
        </button>
      )}
    </Badge>
  )
}

export { Tag }
