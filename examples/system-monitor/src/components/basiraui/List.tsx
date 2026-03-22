import * as React from "react"
import { cn } from "@/lib/utils"

export interface ListProps extends React.HTMLAttributes<HTMLUListElement> {
  ordered?: boolean
  variant?: "bullet" | "number" | "none"
}

export const List = React.forwardRef<HTMLUListElement, ListProps>(
  ({ className, ordered = false, variant, children, ...props }, ref) => {
    const Component = ordered ? "ol" : "ul"
    
    let listStyle = "list-none"
    if (variant === "bullet" || (!variant && !ordered)) listStyle = "list-disc pl-6"
    if (variant === "number" || (!variant && ordered)) listStyle = "list-decimal pl-6"

    return (
      <Component
        ref={ref as any}
        className={cn("space-y-2", listStyle, className)}
        {...props}
      >
        {children}
      </Component>
    )
  }
)
List.displayName = "List"

export interface ListItemProps extends React.LiHTMLAttributes<HTMLLIElement> {}
export const ListItem = React.forwardRef<HTMLLIElement, ListItemProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <li ref={ref} className={cn("leading-relaxed", className)} {...props}>
        {children}
      </li>
    )
  }
)
ListItem.displayName = "ListItem"
