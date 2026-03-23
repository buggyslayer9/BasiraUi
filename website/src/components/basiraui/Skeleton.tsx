import * as React from "react"
import { cn } from "@/lib/utils"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-secondary",
        className
      )}
      style={{ animation: "duo-pulse 1.5s ease-in-out infinite" }}
      {...props}
    />
  )
}

export { Skeleton }
