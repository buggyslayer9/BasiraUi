"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface CodeEditorProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  language?: string
}

export const CodeEditor = React.forwardRef<HTMLTextAreaElement, CodeEditorProps>(
  ({ className, value, onChange, language = "plaintext", ...props }, ref) => {
    return (
      <div className={cn("relative font-mono text-sm group rounded-md border bg-muted/30", className)}>
        {/* Language Badge */}
        <div className="absolute right-2 top-2 z-10 text-xs font-medium text-muted-foreground bg-background/80 px-2 py-1 rounded backdrop-blur">
          {language}
        </div>
        
        {/* Editor Area */}
        <textarea
          ref={ref}
          value={value}
          onChange={onChange}
          spellCheck={false}
          className="w-full h-full min-h-[200px] resize-y bg-transparent p-4 outline-none text-foreground placeholder:text-muted-foreground focus:ring-2 ring-inset ring-primary rounded-md"
          {...props}
        />
      </div>
    )
  }
)
CodeEditor.displayName = "CodeEditor"
