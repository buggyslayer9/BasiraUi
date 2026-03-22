"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface PDFViewerProps extends React.IframeHTMLAttributes<HTMLIFrameElement> {
  fileUrl: string
  fallbackMessage?: string
}

export const PDFViewer = React.forwardRef<HTMLIFrameElement, PDFViewerProps>(
  ({ className, fileUrl, fallbackMessage = "Unable to load PDF. Please download it instead.", ...props }, ref) => {
    return (
      <div className={cn("relative w-full h-[500px] rounded-md border overflow-hidden", className)}>
        <iframe
          ref={ref}
          src={`${fileUrl}#toolbar=0`}
          className="w-full h-full border-none data-[loaded=false]:opacity-0 transition-opacity"
          title="PDF Viewer"
          {...props}
        >
          <div className="flex items-center justify-center w-full h-full bg-muted text-muted-foreground text-sm p-4 text-center">
            {fallbackMessage}
          </div>
        </iframe>
      </div>
    )
  }
)
PDFViewer.displayName = "PDFViewer"
