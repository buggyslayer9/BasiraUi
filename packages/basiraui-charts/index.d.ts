/**
 * @basiraui/charts — Extended Chart Components
 *
 * Provides additional chart types beyond the core library.
 */
import * as React from "react";

export interface GaugeChartProps {
  value: number;
  min?: number;
  max?: number;
  label?: string;
  colors?: string[];
  width?: number;
  height?: number;
  className?: string;
}

export interface RadarChartProps {
  data: { label: string; value: number }[];
  maxValue?: number;
  colors?: string[];
  width?: number;
  height?: number;
  className?: string;
}

export interface TreemapProps {
  data: { name: string; value: number; children?: TreemapProps["data"] }[];
  colors?: string[];
  width?: number;
  height?: number;
  className?: string;
}

export interface SankeyProps {
  nodes: { id: string; label: string }[];
  links: { source: string; target: string; value: number }[];
  width?: number;
  height?: number;
  className?: string;
}

export declare const GaugeChart: React.FC<GaugeChartProps>;
export declare const RadarChart: React.FC<RadarChartProps>;
export declare const Treemap: React.FC<TreemapProps>;
export declare const SankeyDiagram: React.FC<SankeyProps>;
