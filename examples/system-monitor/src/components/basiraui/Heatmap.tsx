"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface HeatmapData {
  x: string
  y: string
  value: number
}

export interface HeatmapProps {
  data: HeatmapData[]
  xLabels: string[]
  yLabels: string[]
  colorScale?: (value: number) => string
  className?: string
}

// Simple fallback color generator based on value 0-100
const defaultColorScale = (val: number) => {
  const intensity = Math.min(Math.max(val, 0), 100) / 100
  return `rgba(59, 130, 246, ${intensity})` // Blue scale
}

export function Heatmap({ data, xLabels, yLabels, colorScale = defaultColorScale, className }: HeatmapProps) {
  const getValue = (x: string, y: string) => {
    return data.find(d => d.x === x && d.y === y)?.value || 0
  }

  return (
    <div className={cn("overflow-x-auto", className)}>
      <div className="flex">
        {/* Y Axis Labels */}
        <div className="flex flex-col mt-6 mr-2">
          {yLabels.map((y) => (
            <div key={y} className="h-8 flex items-center justify-end text-xs text-muted-foreground pr-2 w-16 truncate">
              {y}
            </div>
          ))}
        </div>
        
        {/* Heatmap Grid */}
        <div className="flex flex-col">
          {/* X Axis Labels */}
          <div className="flex mb-2 h-4">
            {xLabels.map((x) => (
              <div key={x} className="w-8 flex justify-center text-xs text-muted-foreground truncate px-1">
                {x}
              </div>
            ))}
          </div>
          
          {/* Cells */}
          <div className="flex flex-col gap-1">
            {yLabels.map((y) => (
              <div key={y} className="flex gap-1 h-8">
                {xLabels.map((x) => {
                  const val = getValue(x, y)
                  return (
                    <div
                      key={`${x}-${y}`}
                      className="w-8 h-8 rounded-sm group relative"
                      style={{ backgroundColor: colorScale(val) }}
                    >
                      <div className="absolute opacity-0 group-hover:opacity-100 bg-foreground text-background text-xs rounded px-2 py-1 -top-8 left-1/2 -translate-x-1/2 pointer-events-none z-10 whitespace-nowrap transition-opacity">
                        {x}, {y}: {val}
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
