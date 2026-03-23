"use client"

import * as React from "react"
import Link from "next/link"
import { Github, Menu } from "lucide-react"

import { Button } from "@/components/basiraui/Button"
import { CommandPalette } from "@/components/basiraui/CommandPalette"
import { ThemeToggle } from "./ThemeToggle"
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
} from "@/components/basiraui/Modal"
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between mx-auto px-4 md:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-xl truncate sm:w-auto">
              بصيرة <span className="text-primary tracking-tight">BasiraUI</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/docs/getting-started"
              className="text-foreground/60 transition-colors hover:text-foreground"
            >
              Docs
            </Link>
            <Link
              href="/docs/components"
              className="text-foreground/60 transition-colors hover:text-foreground"
            >
              Components
            </Link>
            <Link
              href="/docs/architecture"
              className="text-foreground/60 transition-colors hover:text-foreground"
            >
              Architecture
            </Link>
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <div className="flex items-center space-x-2 w-full md:w-auto">
            {/* Command palette search logic would go here */}
            <div className="hidden sm:block">
               <CommandPalette />
            </div>
            
            <Link
              href="https://github.com/basiraui/basiraui"
              target="_blank"
              rel="noreferrer"
            >
              <div
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 py-2 w-9 px-0"
              >
                <Github className="h-4 w-4" />
                <span className="sr-only">GitHub</span>
              </div>
            </Link>
            <ThemeToggle />
            
            <div className="md:hidden">
              <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(true)}>
                <Menu className="h-5 w-5" />
              </Button>
              <Modal open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <ModalContent className="max-w-[300px]">
                  <ModalHeader>
                    <ModalTitle>Navigation</ModalTitle>
                  </ModalHeader>
                  <nav className="flex flex-col space-y-4 text-sm">
                    <Link href="/docs/getting-started" onClick={() => setMobileMenuOpen(false)}>Getting Started</Link>
                    <Link href="/docs/components" onClick={() => setMobileMenuOpen(false)}>Components</Link>
                    <Link href="/docs/architecture" onClick={() => setMobileMenuOpen(false)}>Architecture</Link>
                  </nav>
                </ModalContent>
              </Modal>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
