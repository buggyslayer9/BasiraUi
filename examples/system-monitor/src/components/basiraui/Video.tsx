import * as React from "react"
import { cn } from "@/lib/utils"

export interface VideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  poster?: string
}

export const Video = React.forwardRef<HTMLVideoElement, VideoProps>(
  ({ className, poster, children, ...props }, ref) => {
    return (
      <div className={cn("relative overflow-hidden rounded-lg border bg-muted", className)}>
        <video
          ref={ref}
          poster={poster}
          className="w-full h-auto object-cover"
          controls
          {...props}
        >
          {children}
          Your browser does not support the video tag.
        </video>
      </div>
    )
  }
)
Video.displayName = "Video"
