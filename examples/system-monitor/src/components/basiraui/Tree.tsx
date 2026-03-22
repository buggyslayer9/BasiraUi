"use client"

import * as React from "react"
import { ChevronRight, ChevronDown, Folder, File } from "lucide-react"
import { cn } from "@/lib/utils"

export interface TreeItemData {
  id: string
  name: string
  children?: TreeItemData[]
  icon?: React.ReactNode
}

export interface TreeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  data: TreeItemData[]
  onSelect?: (item: TreeItemData) => void
  selectedId?: string
}

export function Tree({ data, onSelect, selectedId, className, ...props }: TreeProps) {
  const [expanded, setExpanded] = React.useState<Set<string>>(new Set())

  const toggle = (id: string) => {
    const newExpanded = new Set(expanded)
    if (newExpanded.has(id)) newExpanded.delete(id)
    else newExpanded.add(id)
    setExpanded(newExpanded)
  }

  const renderTree = (nodes: TreeItemData[], level: number = 0) => {
    return (
      <ul className={cn("space-y-1", level > 0 && "ml-4 border-l pl-2")}>
        {nodes.map((node) => {
          const isExpanded = expanded.has(node.id)
          const isSelected = selectedId === node.id
          const hasChildren = node.children && node.children.length > 0

          return (
            <li key={node.id}>
              <div
                className={cn(
                  "flex items-center rounded-sm px-2 py-1 cursor-pointer text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  isSelected && "bg-accent text-accent-foreground"
                )}
                onClick={() => {
                  if (hasChildren) toggle(node.id)
                  onSelect?.(node)
                }}
              >
                <div className="w-4 h-4 mr-1 flex items-center justify-center">
                  {hasChildren ? (
                    isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />
                  ) : (
                    <span className="w-4 h-4" /> // Spacer
                  )}
                </div>
                {node.icon ? (
                  <span className="mr-2">{node.icon}</span>
                ) : hasChildren ? (
                  <Folder className="w-4 h-4 mr-2 text-primary" />
                ) : (
                  <File className="w-4 h-4 mr-2 text-muted-foreground" />
                )}
                <span className="truncate">{node.name}</span>
              </div>
              {hasChildren && isExpanded && renderTree(node.children!, level + 1)}
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <div className={cn("w-full overflow-auto rounded-md border p-2", className)} {...props}>
      {renderTree(data)}
    </div>
  )
}
