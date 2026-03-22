import { cn } from "@/lib/utils"
// We also create Spinner here for simplicity
import { Loader2 } from "lucide-react"

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-primary/10", className)}
      {...props}
    />
  )
}

function Spinner({ className, ...props }: React.HTMLAttributes<SVGSVGElement>) {
  return (
    <Loader2 
      className={cn("h-4 w-4 animate-spin", className)} 
      {...props} 
    />
  )
}

export { Skeleton, Spinner }
