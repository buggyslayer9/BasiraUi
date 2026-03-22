import * as React from "react"
import { Plus, Minus } from "lucide-react"
import { Input } from "@/components/basiraui/Input"
import { Button } from "@/components/basiraui/Button"
import { cn } from "@/lib/utils"

export interface NumberInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value?: number
  min?: number
  max?: number
  step?: number
  onChange?: (value: number) => void
}

export const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  ({ className, value, min = -Infinity, max = Infinity, step = 1, onChange, ...props }, ref) => {
    
    const handleIncrement = () => {
      const current = value ?? Number(props.defaultValue) ?? 0
      const next = Math.min(max, current + step)
      onChange?.(next)
    }

    const handleDecrement = () => {
      const current = value ?? Number(props.defaultValue) ?? 0
      const next = Math.max(min, current - step)
      onChange?.(next)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = parseFloat(e.target.value)
      if (!isNaN(val)) onChange?.(val)
    }

    return (
      <div className={cn("flex items-center", className)}>
        <Button 
          type="button" 
          variant="outline" 
          size="icon" 
          className="rounded-r-none border-r-0 h-9 w-9" 
          disabled={value !== undefined && value <= min}
          onClick={handleDecrement}
        >
          <Minus className="h-4 w-4" />
        </Button>
        <Input
          ref={ref}
          type="number"
          className="rounded-none h-9 text-center tabular-nums focus-visible:z-10"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={handleChange}
          {...props}
        />
        <Button 
          type="button" 
          variant="outline" 
          size="icon" 
          className="rounded-l-none border-l-0 h-9 w-9"
          disabled={value !== undefined && value >= max}
          onClick={handleIncrement}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    )
  }
)
NumberInput.displayName = "NumberInput"
