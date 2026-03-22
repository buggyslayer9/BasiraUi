"use client"

import * as React from "react"
import { UploadCloud, File, X } from "lucide-react"
import { cn } from "@/lib/utils"

export interface FileInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  onChange?: (files: FileList | null) => void
  dragLabel?: string
}

export const FileInput = React.forwardRef<HTMLInputElement, FileInputProps>(
  ({ className, onChange, dragLabel = "Click or drag file to this area to upload", ...props }, ref) => {
    const inputRef = React.useRef<HTMLInputElement>(null)
    const [dragActive, setDragActive] = React.useState(false)
    const [selectedFiles, setSelectedFiles] = React.useState<FileList | null>(null)

    const handleDrag = (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      if (e.type === "dragenter" || e.type === "dragover") {
        setDragActive(true)
      } else if (e.type === "dragleave") {
        setDragActive(false)
      }
    }

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault()
      e.stopPropagation()
      setDragActive(false)
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        setSelectedFiles(e.dataTransfer.files)
        onChange?.(e.dataTransfer.files)
      }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      e.preventDefault()
      if (e.target.files && e.target.files[0]) {
        setSelectedFiles(e.target.files)
        onChange?.(e.target.files)
      }
    }

    const triggerSelect = () => {
      if (inputRef.current) inputRef.current.click()
    }

    const clearFiles = (e: React.MouseEvent) => {
      e.stopPropagation()
      setSelectedFiles(null)
      onChange?.(null)
      if (inputRef.current) inputRef.current.value = ""
    }

    return (
      <div 
        className={cn("w-full", className)}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div 
          onClick={triggerSelect}
          className={cn(
            "relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors",
            dragActive ? "border-primary bg-primary/5" : "border-border hover:bg-muted/50"
          )}
        >
          <input
            {...props}
            ref={(e) => {
              // @ts-ignore
              inputRef.current = e
              if (typeof ref === 'function') ref(e)
              else if (ref) ref.current = e
            }}
            type="file"
            className="hidden"
            onChange={handleChange}
          />
          
          {selectedFiles && selectedFiles.length > 0 ? (
            <div className="flex flex-col items-center p-4">
              <File className="w-8 h-8 mb-2 text-primary" />
              <p className="text-sm font-semibold truncate max-w-[200px]">
                {selectedFiles[0].name}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {(selectedFiles[0].size / 1024).toFixed(1)} KB
              </p>
              <button 
                onClick={clearFiles}
                className="absolute top-2 right-2 p-1 rounded-full hover:bg-muted"
                type="button"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-6 text-center">
              <UploadCloud className="w-8 h-8 mb-3 text-muted-foreground" />
              <p className="text-sm font-medium">{dragLabel}</p>
            </div>
          )}
        </div>
      </div>
    )
  }
)
FileInput.displayName = "FileInput"
