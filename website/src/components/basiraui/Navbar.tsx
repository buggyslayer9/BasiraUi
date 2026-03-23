import * as React from "react"
import { cn } from "@/lib/utils"

interface NavbarProps extends React.HTMLAttributes<HTMLElement> {}

const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ className, ...props }, ref) => (
    <nav
      ref={ref}
      className={cn(
        "flex items-center justify-between h-16 px-6 bg-background border-b-2 border-border sticky top-0 z-40",
        className
      )}
      {...props}
    />
  )
)
Navbar.displayName = "Navbar"

const NavbarBrand = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center gap-2 font-extrabold text-lg text-[#58CC02]", className)}
    {...props}
  />
))
NavbarBrand.displayName = "NavbarBrand"

const NavbarItems = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center gap-1", className)}
    {...props}
  />
))
NavbarItems.displayName = "NavbarItems"

interface NavbarLinkProps extends React.HTMLAttributes<HTMLButtonElement> {
  active?: boolean
}

const NavbarLink = React.forwardRef<HTMLButtonElement, NavbarLinkProps>(
  ({ className, active = false, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "px-4 py-2 rounded-xl text-sm font-bold transition-all duration-150 uppercase tracking-wide",
        active
          ? "bg-[#DDF4FF] text-[#1899D6]"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
        className
      )}
      {...props}
    />
  )
)
NavbarLink.displayName = "NavbarLink"

export { Navbar, NavbarBrand, NavbarItems, NavbarLink }
