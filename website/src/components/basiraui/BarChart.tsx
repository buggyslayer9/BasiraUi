"use client"

import * as React from "react"
import {
  Bar,
  BarChart as RechartsBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts"

export interface BarChartProps {
  data: any[]
  categories: string[]
  index: string
  colors?: string[]
  valueFormatter?: (value: number) => string
  height?: number | string
  className?: string
  layout?: "vertical" | "horizontal"
}

const defaultColors = ["hsl(var(--primary))", "#3b82f6", "#10b981", "#f59e0b"]

export function BarChart({
  data,
  categories,
  index,
  colors = defaultColors,
  valueFormatter = (val) => `${val}`,
  height = 300,
  layout = "horizontal",
  className,
}: BarChartProps) {
  return (
    <div className={className} style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart data={data} layout={layout} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={layout === "horizontal"} horizontal={layout === "vertical"} stroke="hsl(var(--border))" />
          <XAxis 
            type={layout === "horizontal" ? "category" : "number"}
            dataKey={layout === "horizontal" ? index : undefined} 
            stroke="hsl(var(--muted-foreground))" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis 
            type={layout === "vertical" ? "category" : "number"}
            dataKey={layout === "vertical" ? index : undefined}
            stroke="hsl(var(--muted-foreground))" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            tickFormatter={layout === "horizontal" ? valueFormatter : undefined}
          />
          <Tooltip 
            cursor={{ fill: 'hsl(var(--muted))' }}
            contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--card))', color: 'hsl(var(--card-foreground))' }}
            formatter={(value: any) => [valueFormatter(value as number)]}
            labelStyle={{ color: 'hsl(var(--foreground))', fontWeight: 600, marginBottom: '4px' }}
          />
          {categories.map((category, i) => (
            <Bar
              key={category}
              dataKey={category}
              fill={colors[i % colors.length]}
              radius={layout === "horizontal" ? [4, 4, 0, 0] : [0, 4, 4, 0]}
            />
          ))}
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  )
}
