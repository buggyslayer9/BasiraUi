import * as React from "react"
import type { LucideProps } from "lucide-react"
import { cn } from "@/lib/utils"

export interface IconProps extends Omit<LucideProps, "ref"> {
  icon: React.ElementType
}

export const Icon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ icon: IconComponent, className, size = 24, ...props }, ref) => {
    return (
      <IconComponent
        ref={ref}
        size={size}
        className={cn("text-current", className)}
        {...props}
      />
    )
  }
)
Icon.displayName = "Icon"
