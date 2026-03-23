"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface DrawerProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  side?: "left" | "right"
  children: React.ReactNode
}

function Drawer({ open, onOpenChange, side = "right", children }: DrawerProps) {
  if (!open) return null

  const sideClasses = side === "right"
    ? "right-0 rounded-l-3xl"
    : "left-0 rounded-r-3xl"

  const slideAnimation = side === "right"
    ? "duo-slide-right"
    : "duo-slide-right"

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        style={{ animation: "duo-fade-in 0.2s ease-out" }}
        onClick={() => onOpenChange?.(false)}
      />
      <div
        className={cn(
          "fixed top-0 bottom-0 z-50 w-full max-w-sm bg-background border-2 border-border shadow-xl",
          sideClasses
        )}
        style={{ animation: `${slideAnimation} 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)` }}
      >
        {children}
      </div>
    </div>
  )
}

const DrawerContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col h-full p-6", className)}
    {...props}
  />
))
DrawerContent.displayName = "DrawerContent"

const DrawerHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-2 mb-6 pb-4 border-b-2 border-border", className)}
    {...props}
  />
))
DrawerHeader.displayName = "DrawerHeader"

const DrawerTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn("text-xl font-extrabold text-foreground", className)}
    {...props}
  />
))
DrawerTitle.displayName = "DrawerTitle"

export { Drawer, DrawerContent, DrawerHeader, DrawerTitle }
