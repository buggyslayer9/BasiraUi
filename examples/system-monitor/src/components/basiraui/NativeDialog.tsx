"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"

import { cn } from "@/lib/utils"
import { TitleBar } from "./TitleBar"

export const NativeDialogRoot = DialogPrimitive.Root
export const NativeDialogTrigger = DialogPrimitive.Trigger
export const NativeDialogClose = DialogPrimitive.Close
export const NativeDialogPortal = DialogPrimitive.Portal

export const NativeDialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/20 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
  />
))
NativeDialogOverlay.displayName = DialogPrimitive.Overlay.displayName

interface NativeDialogContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  title?: string
  platform?: "mac" | "windows" | "linux"
}

export const NativeDialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  NativeDialogContentProps
>(({ className, children, title = "Dialog", platform = "mac", ...props }, ref) => (
  <NativeDialogPortal>
    <NativeDialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 flex flex-col w-full max-w-lg translate-x-[-50%] translate-y-[-50%] overflow-hidden rounded-xl border bg-background shadow-2xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]",
        className
      )}
      {...props}
    >
      <TitleBar title={title} platform={platform} className="bg-muted/30" />
      <div className="p-6 flex-1">
        {children}
      </div>
    </DialogPrimitive.Content>
  </NativeDialogPortal>
))
NativeDialogContent.displayName = DialogPrimitive.Content.displayName
