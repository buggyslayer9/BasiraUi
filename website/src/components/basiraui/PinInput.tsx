"use client"

import * as React from "react"
import { Input } from "@/components/basiraui/Input"
import { cn } from "@/lib/utils"

export interface PinInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  length?: number
  value?: string
  onChange?: (value: string) => void
  disabled?: boolean
}

export const PinInput = React.forwardRef<HTMLDivElement, PinInputProps>(
  ({ className, length = 4, value = "", onChange, disabled, ...props }, ref) => {
    const inputRefs = React.useRef<(HTMLInputElement | null)[]>([])
    
    // Initialize array safely based on length
    const pins = React.useMemo(() => {
      const p = value.split("").slice(0, length)
      while (p.length < length) p.push("")
      return p
    }, [value, length])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
      const val = e.target.value
      // Handle paste
      if (val.length > 1) {
        const pasted = val.slice(0, length).split("")
        while (pasted.length < length) pasted.push("")
        onChange?.(pasted.join(""))
        // Focus last filled
        const nextFocus = Math.min(val.length, length - 1)
        inputRefs.current[nextFocus]?.focus()
        return
      }

      // Handle single char
      const newPins = [...pins]
      newPins[index] = val
      onChange?.(newPins.join(""))

      if (val && index < length - 1) {
        inputRefs.current[index + 1]?.focus()
      }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
      if (e.key === "Backspace" && !pins[index] && index > 0) {
        e.preventDefault()
        inputRefs.current[index - 1]?.focus()
        const newPins = [...pins]
        newPins[index - 1] = ""
        onChange?.(newPins.join(""))
      }
    }

    return (
      <div ref={ref} className={cn("flex items-center gap-2", className)} {...props}>
        {pins.map((pin, i) => (
          <Input
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el
            }}
            type="text"
            inputMode="numeric"
            maxLength={length} // Allow paste of full length
            value={pin}
            onChange={(e) => handleChange(e, i)}
            onKeyDown={(e) => handleKeyDown(e, i)}
            disabled={disabled}
            className="w-10 h-12 text-center text-lg font-bold sm:w-12 sm:h-14 placeholder:text-muted"
          />
        ))}
      </div>
    )
  }
)
PinInput.displayName = "PinInput"
