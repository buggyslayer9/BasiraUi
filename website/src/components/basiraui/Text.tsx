import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const textVariants = cva("", {
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
      xl: "text-xl",
    },
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
      extrabold: "font-extrabold",
    },
    textColor: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      primary: "text-[#58CC02]",
      blue: "text-[#1CB0F6]",
      red: "text-[#FF4B4B]",
      gold: "text-[#C49700]",
      purple: "text-[#CE82FF]",
      white: "text-background",
    },
  },
  defaultVariants: {
    size: "md",
    weight: "medium",
    textColor: "default",
  },
})

interface TextProps extends Omit<React.HTMLAttributes<HTMLElement>, "color"> {
  size?: VariantProps<typeof textVariants>["size"]
  weight?: VariantProps<typeof textVariants>["weight"]
  color?: "default" | "muted" | "primary" | "blue" | "red" | "gold" | "purple" | "white"
  as?: React.ElementType
}

const Text = React.forwardRef<HTMLElement, TextProps>(
  ({ className, size, weight, color, as: Tag = "p", ...props }, ref) => {
    return (
      <Tag
        ref={ref}
        className={cn(
          textVariants({ size, weight, textColor: color as VariantProps<typeof textVariants>["textColor"] }),
          className
        )}
        {...props}
      />
    )
  }
)
Text.displayName = "Text"

export { Text, textVariants }
