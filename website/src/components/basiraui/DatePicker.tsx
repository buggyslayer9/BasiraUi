"use client"

import * as React from "react"
import { Input } from "@/components/basiraui/Input"
import { cn } from "@/lib/utils"

export interface DatePickerProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {}

export const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(
  ({ className, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        type="date"
        className={cn("w-full appearance-none", className)}
        {...props}
      />
    )
  }
)
DatePicker.displayName = "DatePicker"
