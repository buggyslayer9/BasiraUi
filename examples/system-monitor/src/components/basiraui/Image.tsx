import * as React from "react"
import NextImage, { ImageProps as NextImageProps } from "next/image"
import { cn } from "@/lib/utils"

export interface ImageProps extends NextImageProps {
  fallbackSrc?: string
}

export const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  ({ className, fallbackSrc, src, alt, ...props }, ref) => {
    const [error, setError] = React.useState(false)

    return (
      <div className={cn("relative overflow-hidden rounded-md", className)}>
        <NextImage
          ref={ref as any}
          src={error && fallbackSrc ? fallbackSrc : src}
          alt={alt}
          onError={() => setError(true)}
          className={cn(
            "object-cover transition-all duration-300",
            error && !fallbackSrc ? "opacity-0" : "opacity-100"
          )}
          {...props}
        />
      </div>
    )
  }
)
Image.displayName = "Image"
