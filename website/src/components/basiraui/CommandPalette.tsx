"use client"

import * as React from "react"
import { Search } from "lucide-react"

import { Button } from "@/components/basiraui/Button"
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalTitle,
} from "@/components/basiraui/Modal"
import { Input } from "@/components/basiraui/Input"
import { ScrollArea } from "@/components/basiraui/ScrollArea"

export function CommandPalette() {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  return (
    <>
      <Button
        variant="outline"
        className="relative h-9 w-full justify-start text-sm text-muted-foreground sm:pr-12 md:w-40 lg:w-64"
        onClick={() => setOpen(true)}
      >
        <span className="hidden lg:inline-flex">Search documentation...</span>
        <span className="inline-flex lg:hidden">Search...</span>
        <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-5 select-none items-center gap-1 rounded-lg border-2 border-border bg-muted px-1.5 font-mono text-[10px] font-bold opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>
      <Modal open={open} onOpenChange={setOpen}>
        <ModalContent className="sm:max-w-[425px] p-0 overflow-hidden">
          <ModalHeader className="sr-only">
            <ModalTitle>Search Documentation</ModalTitle>
          </ModalHeader>
          <div className="flex items-center border-b-2 border-border px-4">
            <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
            <Input 
              placeholder="Type a command or search..." 
              className="flex h-12 w-full rounded-none bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground border-0 focus:ring-0 focus:border-0" 
            />
          </div>
          <ScrollArea className="h-[300px] p-4">
            <div className="text-sm text-center text-muted-foreground font-medium mt-10">
              No results found. Start typing to search.
            </div>
          </ScrollArea>
        </ModalContent>
      </Modal>
    </>
  )
}
