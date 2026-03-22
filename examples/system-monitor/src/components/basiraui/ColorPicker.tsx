"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface ColorPickerProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {}

export const ColorPicker = React.forwardRef<HTMLInputElement, ColorPickerProps>(
  ({ className, disabled, ...props }, ref) => {
    return (
      <div className={cn("relative inline-flex items-center", className)}>
        <input
          ref={ref}
          type="color"
          disabled={disabled}
          className={cn(
            "h-10 w-10 cursor-pointer appearance-none rounded-md border border-input bg-transparent p-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
        />
      </div>
    )
  }
)
ColorPicker.displayName = "ColorPicker"
