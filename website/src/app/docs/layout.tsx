import Link from "next/link"

import { ScrollArea } from "@/components/basiraui/ScrollArea"

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="container flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 mx-auto px-4">
      <aside className="fixed top-14 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 md:sticky md:block border-r pr-6">
        <ScrollArea className="h-full py-6 pr-6 lg:py-8">
          <div className="w-full">
            <div className="pb-4">
              <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold">
                Getting Started
              </h4>
              <div className="grid grid-flow-row auto-rows-max text-sm">
                <Link
                  href="/docs/getting-started"
                  className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-muted-foreground"
                >
                  Installation
                </Link>
                <Link
                  href="/docs/architecture"
                  className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-muted-foreground"
                >
                  Architecture
                </Link>
              </div>
            </div>
            
            <div className="pb-4">
              <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold">
                Core Logic
              </h4>
              <div className="grid grid-flow-row auto-rows-max text-sm">
                <Link
                  href="/docs/ipc"
                  className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-muted-foreground"
                >
                  IPC Bridge
                </Link>
                <Link
                  href="/docs/styling"
                  className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-muted-foreground"
                >
                  Styling & Theming
                </Link>
                <Link
                  href="/docs/packaging"
                  className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-muted-foreground"
                >
                  Packaging &amp; Distribution
                </Link>
                <Link
                  href="/docs/libraries"
                  className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-muted-foreground"
                >
                  Built-in Libraries
                </Link>
              </div>
            </div>
            
            <div className="pb-4">
              <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold">
                Components
              </h4>
              <div className="grid grid-flow-row auto-rows-max text-sm">
                <Link
                  href="/docs/components"
                  className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-muted-foreground"
                >
                  All Components
                </Link>
              </div>
            </div>

            <div className="pb-4">
              <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold">
                Resources
              </h4>
              <div className="grid grid-flow-row auto-rows-max text-sm">
                <Link
                  href="/docs/api-reference"
                  className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-muted-foreground"
                >
                  API Reference
                </Link>
                <Link
                  href="/docs/language-guides"
                  className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-muted-foreground"
                >
                  Language Guides
                </Link>
                <Link
                  href="/docs/tutorials"
                  className="group flex w-full items-center rounded-md border border-transparent px-2 py-1 hover:underline text-muted-foreground"
                >
                  Tutorials
                </Link>
              </div>
            </div>
          </div>
        </ScrollArea>
      </aside>
      <main className="relative py-6 lg:gap-10 lg:py-8 xl:grid xl:grid-cols-[1fr_300px]">
        <div className="mx-auto w-full min-w-0">
          {children}
        </div>
      </main>
    </div>
  )
}
