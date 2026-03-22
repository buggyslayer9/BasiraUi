import * as React from "react"
import { cn } from "@/lib/utils"

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {}

export const Form = React.forwardRef<HTMLFormElement, FormProps>(
  ({ className, ...props }, ref) => {
    return (
      <form
        ref={ref}
        className={cn("space-y-6", className)}
        {...props}
      />
    )
  }
)
Form.displayName = "Form"

export interface FormFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: React.ReactNode
  error?: string
  description?: React.ReactNode
  isRequired?: boolean
}

export const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(
  ({ className, label, error, description, isRequired, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("flex flex-col space-y-2", className)} {...props}>
        {label && (
          <label className={cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", error && "text-destructive")}>
            {label}
            {isRequired && <span className="text-destructive ml-1">*</span>}
          </label>
        )}
        {children}
        {description && !error && (
          <p className="text-[0.8rem] text-muted-foreground">{description}</p>
        )}
        {error && (
          <p className="text-[0.8rem] font-medium text-destructive">{error}</p>
        )}
      </div>
    )
  }
)
FormField.displayName = "FormField"
