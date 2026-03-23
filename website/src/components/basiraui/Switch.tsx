"use client"

import * as React from "react"
import * as SwitchPrimitives from "@radix-ui/react-switch"
import { cn } from "@/lib/utils"

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#58CC02]/20 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[#58CC02] data-[state=checked]:border-b-2 data-[state=checked]:border-[#46a302] data-[state=unchecked]:bg-secondary data-[state=unchecked]:border-b-2 data-[state=unchecked]:border-muted-foreground",
      className
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-6 w-6 rounded-full bg-background shadow-md ring-0 transition-all duration-200 data-[state=checked]:translate-x-[26px] data-[state=unchecked]:translate-x-[2px] data-[state=checked]:shadow-lg"
      )}
    />
  </SwitchPrimitives.Root>
))
Switch.displayName = SwitchPrimitives.Root.displayName

export { Switch }
