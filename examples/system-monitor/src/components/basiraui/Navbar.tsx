import * as React from "react"
import { cn } from "@/lib/utils"

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {}

export const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <header
        ref={ref}
        className={cn(
          "sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
          className
        )}
        {...props}
      >
        <div className="container flex h-14 items-center gap-4 mx-auto px-4 md:px-8">
          {children}
        </div>
      </header>
    )
  }
)
Navbar.displayName = "Navbar"

export interface NavbarBrandProps extends React.HTMLAttributes<HTMLDivElement> {}
export const NavbarBrand = React.forwardRef<HTMLDivElement, NavbarBrandProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("mr-4 flex", className)} {...props}>
        {children}
      </div>
    )
  }
)
NavbarBrand.displayName = "NavbarBrand"

export interface NavbarContentProps extends React.HTMLAttributes<HTMLDivElement> {
  justify?: "start" | "center" | "end"
}
export const NavbarContent = React.forwardRef<HTMLDivElement, NavbarContentProps>(
  ({ className, justify = "start", children, ...props }, ref) => {
    return (
      <div 
        ref={ref} 
        className={cn(
          "flex items-center gap-6 text-sm font-medium",
          justify === "end" ? "ml-auto" : justify === "center" ? "mx-auto" : "",
          className
        )} 
        {...props}
      >
        {children}
      </div>
    )
  }
)
NavbarContent.displayName = "NavbarContent"
