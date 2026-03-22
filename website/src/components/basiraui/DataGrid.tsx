import * as React from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/basiraui/Table"
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react"
import { cn } from "@/lib/utils"

export interface DataGridColumn<T> {
  key: string
  title: React.ReactNode
  render?: (row: T) => React.ReactNode
  sortable?: boolean
}

export interface DataGridProps<T> extends React.HTMLAttributes<HTMLDivElement> {
  data: T[]
  columns: DataGridColumn<T>[]
  onSort?: (key: string, direction: "asc" | "desc" | null) => void
  sortKey?: string
  sortDirection?: "asc" | "desc" | null
}

export function DataGrid<T extends Record<string, any>>({
  className,
  data,
  columns,
  onSort,
  sortKey,
  sortDirection,
  ...props
}: DataGridProps<T>) {
  const handleSort = (key: string) => {
    if (!onSort) return
    if (sortKey === key) {
      if (sortDirection === "asc") onSort(key, "desc")
      else if (sortDirection === "desc") onSort(key, null)
      else onSort(key, "asc")
    } else {
      onSort(key, "asc")
    }
  }

  return (
    <div className={cn("rounded-md border", className)} {...props}>
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((col) => (
              <TableHead 
                key={col.key}
                onClick={() => col.sortable && handleSort(col.key)}
                className={cn(col.sortable && "cursor-pointer select-none")}
              >
                <div className="flex items-center gap-2">
                  {col.title}
                  {col.sortable && (
                    <span className="text-muted-foreground w-4 h-4 inline-flex items-center justify-center">
                      {sortKey === col.key ? (
                        sortDirection === "asc" ? <ArrowUp className="w-3 h-3" /> :
                        sortDirection === "desc" ? <ArrowDown className="w-3 h-3" /> :
                        <ArrowUpDown className="w-3 h-3 opacity-50" />
                      ) : (
                        <ArrowUpDown className="w-3 h-3 opacity-50" />
                      )}
                    </span>
                  )}
                </div>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.length === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
          {data.map((row, i) => (
            <TableRow key={i}>
              {columns.map((col) => (
                <TableCell key={col.key}>
                  {col.render ? col.render(row) : row[col.key]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
