import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap font-extrabold uppercase tracking-wide transition-all duration-150 ease-in-out focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        default:
          "bg-[#58CC02] text-background rounded-2xl border-b-[4px] border-[#46a302] hover:bg-[#61E002] active:border-b-0 active:translate-y-[4px] active:shadow-none shadow-none",
        destructive:
          "bg-[#FF4B4B] text-background rounded-2xl border-b-[4px] border-[#EA2B2B] hover:bg-[#FF6060] active:border-b-0 active:translate-y-[4px]",
        outline:
          "bg-background text-foreground rounded-2xl border-2 border-border border-b-[4px] hover:bg-muted active:border-b-2 active:translate-y-[2px]",
        secondary:
          "bg-[#1CB0F6] text-background rounded-2xl border-b-[4px] border-[#1899D6] hover:bg-[#38C0FF] active:border-b-0 active:translate-y-[4px]",
        ghost:
          "text-muted-foreground rounded-2xl hover:bg-muted hover:text-foreground",
        link:
          "text-[#1CB0F6] underline-offset-4 hover:underline font-bold",
        premium:
          "bg-[#CE82FF] text-background rounded-2xl border-b-[4px] border-[#B366E2] hover:bg-[#D99BFF] active:border-b-0 active:translate-y-[4px]",
        gold:
          "bg-[#FFC800] text-background rounded-2xl border-b-[4px] border-[#E5B400] hover:bg-[#FFD633] active:border-b-0 active:translate-y-[4px]",
      },
      size: {
        default: "h-12 px-6 py-3 text-sm",
        sm: "h-10 px-4 py-2 text-xs",
        lg: "h-14 px-10 py-4 text-base",
        xl: "h-16 px-12 py-5 text-lg",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
