"use client"

import * as React from "react"
import {
  Scatter,
  ScatterChart as RechartsScatterChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
} from "recharts"

export interface ScatterPlotProps {
  data: any[]
  xAxisKey: string
  yAxisKey: string
  nameKey?: string
  colors?: string[]
  height?: number | string
  className?: string
}

const defaultColors = ["hsl(var(--primary))", "#3b82f6", "#10b981", "#f59e0b"]

export function ScatterPlot({
  data,
  xAxisKey,
  yAxisKey,
  nameKey,
  colors = defaultColors,
  height = 300,
  className,
}: ScatterPlotProps) {
  return (
    <div className={className} style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsScatterChart margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={true} stroke="hsl(var(--border))" />
          <XAxis 
            type="number" 
            dataKey={xAxisKey} 
            name={xAxisKey} 
            stroke="hsl(var(--muted-foreground))" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
          />
          <YAxis 
            type="number" 
            dataKey={yAxisKey} 
            name={yAxisKey} 
            stroke="hsl(var(--muted-foreground))" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
          />
          <Tooltip 
            cursor={{ strokeDasharray: '3 3' }}
            contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', backgroundColor: 'hsl(var(--card))', color: 'hsl(var(--card-foreground))' }}
            formatter={(value: any, name: any) => [value as number, name as string]}
            labelStyle={{ color: 'hsl(var(--foreground))', fontWeight: 600, marginBottom: '4px' }}
          />
          <Scatter name="Values" data={data} fill={colors[0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Scatter>
        </RechartsScatterChart>
      </ResponsiveContainer>
    </div>
  )
}
