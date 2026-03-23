import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const alertVariants = cva(
  "relative w-full rounded-2xl border-2 border-b-4 px-5 py-4 text-sm font-bold transition-all duration-200 [&>svg]:absolute [&>svg]:left-5 [&>svg]:top-4 [&>svg~*]:pl-8",
  {
    variants: {
      variant: {
        default:
          "bg-[#DDF4FF] text-[#1899D6] border-[#BDE6FF] border-b-[#8AD4FF]",
        success:
          "bg-[#D7FFB8] text-[#46a302] border-[#B8F28B] border-b-[#8DE856]",
        destructive:
          "bg-[#FFDFE0] text-[#EA2B2B] border-[#FFB3B3] border-b-[#FF8A8A]",
        warning:
          "bg-[#FFF4CC] text-[#C49700] border-[#FFE680] border-b-[#FFD633]",
        purple:
          "bg-[#F3E5FF] text-[#B366E2] border-[#E6CCFF] border-b-[#D4A6FF]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div
    ref={ref}
    role="alert"
    className={cn(alertVariants({ variant }), className)}
    {...props}
  />
))
Alert.displayName = "Alert"

const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn("mb-1 font-extrabold tracking-tight text-base", className)}
    {...props}
  />
))
AlertTitle.displayName = "AlertTitle"

const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm font-medium opacity-90 [&_p]:leading-relaxed", className)}
    {...props}
  />
))
AlertDescription.displayName = "AlertDescription"

export { Alert, AlertTitle, AlertDescription }
