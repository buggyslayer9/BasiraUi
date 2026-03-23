import * as React from "react"
import { cn } from "@/lib/utils"

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6
}

const levelClasses: Record<number, string> = {
  1: "text-4xl lg:text-5xl font-black tracking-tight",
  2: "text-3xl font-extrabold tracking-tight",
  3: "text-2xl font-extrabold tracking-tight",
  4: "text-xl font-bold",
  5: "text-lg font-bold",
  6: "text-base font-bold",
}

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, level = 2, children, ...props }, ref) => {
    const baseClass = cn("text-foreground", levelClasses[level], className)

    if (level === 1) return <h1 ref={ref} className={baseClass} {...props}>{children}</h1>
    if (level === 3) return <h3 ref={ref} className={baseClass} {...props}>{children}</h3>
    if (level === 4) return <h4 ref={ref} className={baseClass} {...props}>{children}</h4>
    if (level === 5) return <h5 ref={ref} className={baseClass} {...props}>{children}</h5>
    if (level === 6) return <h6 ref={ref} className={baseClass} {...props}>{children}</h6>
    return <h2 ref={ref} className={baseClass} {...props}>{children}</h2>
  }
)
Heading.displayName = "Heading"

export { Heading }
