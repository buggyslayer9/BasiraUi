"use client"

import * as React from "react"
import { MoreHorizontal, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

export interface KanbanCardData {
  id: string
  title: string
  description?: string
  labels?: string[]
}

export interface KanbanColumnData {
  id: string
  title: string
  cards: KanbanCardData[]
}

export interface KanbanBoardProps extends React.HTMLAttributes<HTMLDivElement> {
  columns: KanbanColumnData[]
}

export const KanbanBoard = React.forwardRef<HTMLDivElement, KanbanBoardProps>(
  ({ className, columns, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("flex flex-1 gap-4 overflow-x-auto p-4 items-start min-h-[500px]", className)}
        {...props}
      >
        {columns.map((column) => (
          <div
            key={column.id}
            className="flex w-[300px] shrink-0 flex-col gap-3 rounded-lg bg-muted/50 p-3"
          >
            <div className="flex items-center justify-between font-medium">
              <div className="flex items-center gap-2">
                <span>{column.title}</span>
                <span className="rounded-full bg-muted-foreground/20 px-2 text-xs">
                  {column.cards.length}
                </span>
              </div>
              <button className="rounded-sm p-1 hover:bg-muted text-muted-foreground hover:text-foreground">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>
            
            <div className="flex flex-col gap-2">
              {column.cards.map((card) => (
                <div
                  key={card.id}
                  className="group relative cursor-grab rounded-md border bg-card p-3 shadow-sm hover:border-primary/50"
                  draggable
                >
                  {card.labels && card.labels.length > 0 && (
                    <div className="mb-2 flex gap-1">
                      {card.labels.map((label, idx) => (
                        <span key={idx} className="rounded px-1.5 py-0.5 text-[10px] font-medium bg-primary/10 text-primary">
                          {label}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="text-sm font-medium">{card.title}</div>
                  {card.description && (
                    <div className="mt-1 text-xs text-muted-foreground line-clamp-2">
                      {card.description}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <button className="flex items-center gap-2 rounded-md p-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">
              <Plus className="h-4 w-4" />
              Add card
            </button>
          </div>
        ))}
      </div>
    )
  }
)
KanbanBoard.displayName = "KanbanBoard"
