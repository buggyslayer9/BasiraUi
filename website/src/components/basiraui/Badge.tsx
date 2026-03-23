import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider transition-all duration-150 select-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#58CC02] text-background border-b-2 border-[#46a302]",
        secondary:
          "bg-secondary text-secondary-foreground border-b-2 border-muted-foreground",
        destructive:
          "bg-[#FF4B4B] text-background border-b-2 border-[#EA2B2B]",
        outline:
          "bg-transparent text-foreground border-2 border-border",
        blue:
          "bg-[#DDF4FF] text-[#1899D6] border-b-2 border-[#BDE6FF]",
        gold:
          "bg-[#FFF4CC] text-[#C49700] border-b-2 border-[#FFE680]",
        purple:
          "bg-[#F3E5FF] text-[#B366E2] border-b-2 border-[#E6CCFF]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
