import * as React from "react"
import { cn } from "@/lib/utils"

export interface AudioPlayerProps extends React.AudioHTMLAttributes<HTMLAudioElement> {}

export const AudioPlayer = React.forwardRef<HTMLAudioElement, AudioPlayerProps>(
  ({ className, ...props }, ref) => {
    return (
      <div className={cn("flex items-center rounded-full border bg-card p-1 shadow-sm w-full max-w-md", className)}>
        <audio
          ref={ref}
          controls
          className="h-10 w-full outline-none [&::-webkit-media-controls-panel]:bg-card [&::-webkit-media-controls-current-time-display]:text-foreground [&::-webkit-media-controls-time-remaining-display]:text-foreground"
          {...props}
        >
          Your browser does not support the audio element.
        </audio>
      </div>
    )
  }
)
AudioPlayer.displayName = "AudioPlayer"
