"use client"

import * as React from "react"
import {
  Line,
  LineChart as RechartsLineChart,
  ResponsiveContainer,
} from "recharts"

export interface SparklineProps {
  data: number[] // Simple array of numbers for a sparkline
  color?: string
  height?: number | string
  className?: string
  lineWidth?: number
}

export function Sparkline({
  data,
  color = "hsl(var(--primary))",
  height = 60,
  className,
  lineWidth = 2
}: SparklineProps) {
  const formattedData = data.map((value, index) => ({ index, value }))

  return (
    <div className={className} style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsLineChart data={formattedData}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={lineWidth}
            dot={false}
            isAnimationActive={false}
          />
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  )
}
