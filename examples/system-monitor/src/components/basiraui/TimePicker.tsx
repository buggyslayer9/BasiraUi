"use client"

import * as React from "react"
import { Input } from "@/components/basiraui/Input"
import { cn } from "@/lib/utils"

export interface TimePickerProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {}

export const TimePicker = React.forwardRef<HTMLInputElement, TimePickerProps>(
  ({ className, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        type="time"
        className={cn("w-full appearance-none", className)}
        {...props}
      />
    )
  }
)
TimePicker.displayName = "TimePicker"
