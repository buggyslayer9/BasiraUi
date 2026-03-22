"use client"

import * as React from "react"
import { Bold, Italic, Underline, List, ListOrdered, Link, Image as ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export interface RichTextEditorProps {
  value: string
  onChange: (html: string) => void
  placeholder?: string
  className?: string
}

export function RichTextEditor({ value, onChange, placeholder, className }: RichTextEditorProps) {
  const editorRef = React.useRef<HTMLDivElement>(null)

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML)
    }
  }

  const execCommand = (command: string, value: string | undefined = undefined) => {
    document.execCommand(command, false, value)
    if (editorRef.current) {
      editorRef.current.focus()
    }
  }

  return (
    <div className={cn("flex flex-col rounded-md border", className)}>
      <div className="flex flex-wrap items-center gap-1 border-b bg-muted/50 p-1">
        <button type="button" onClick={() => execCommand("bold")} className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground">
          <Bold className="w-4 h-4" />
        </button>
        <button type="button" onClick={() => execCommand("italic")} className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground">
          <Italic className="w-4 h-4" />
        </button>
        <button type="button" onClick={() => execCommand("underline")} className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground">
          <Underline className="w-4 h-4" />
        </button>
        <div className="w-px h-4 bg-border mx-1" />
        <button type="button" onClick={() => execCommand("insertUnorderedList")} className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground">
          <List className="w-4 h-4" />
        </button>
        <button type="button" onClick={() => execCommand("insertOrderedList")} className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground">
          <ListOrdered className="w-4 h-4" />
        </button>
        <div className="w-px h-4 bg-border mx-1" />
        <button type="button" onClick={() => execCommand("createLink", prompt("URL:") || undefined)} className="p-1.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground">
          <Link className="w-4 h-4" />
        </button>
      </div>
      
      <div
        ref={editorRef}
        contentEditable
        className="min-h-[150px] cursor-text p-4 outline-none prose prose-sm dark:prose-invert max-w-none focus:ring-2 ring-inset ring-primary rounded-b-md"
        onInput={handleInput}
        dangerouslySetInnerHTML={{ __html: value }} // Only for initial render in this simplistic version
        data-placeholder={placeholder}
      />
    </div>
  )
}
