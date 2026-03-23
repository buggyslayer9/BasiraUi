"use client"

import * as React from "react"
import * as CheckboxPrimitive from "@radix-ui/react-checkbox"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
>(({ className, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      "peer h-7 w-7 shrink-0 rounded-lg border-2 border-border border-b-[3px] bg-background ring-offset-background transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#58CC02]/20 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[#58CC02] data-[state=checked]:border-[#46a302] data-[state=checked]:text-background active:translate-y-[1px] active:border-b-2",
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator
      className={cn("flex items-center justify-center text-current")}
    >
      <Check className="h-4 w-4 stroke-[3]" />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
))
Checkbox.displayName = CheckboxPrimitive.Root.displayName

export { Checkbox }
