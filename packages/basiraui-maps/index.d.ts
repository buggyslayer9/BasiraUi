/**
 * @basiraui/maps — Offline/Online Map Widget
 */
import * as React from "react";

export interface MapProps {
  /** Initial center [latitude, longitude]. */
  center?: [number, number];
  /** Initial zoom level (1-20). */
  zoom?: number;
  /** Map tile provider URL template. Default: OpenStreetMap. */
  tileUrl?: string;
  /** Map container width. Default: "100%" */
  width?: string | number;
  /** Map container height. Default: "400px" */
  height?: string | number;
  className?: string;
  /** Called when the map viewport changes. */
  onViewChange?: (center: [number, number], zoom: number) => void;
  children?: React.ReactNode;
}

export interface MarkerProps {
  position: [number, number];
  label?: string;
  icon?: string;
  draggable?: boolean;
  onClick?: () => void;
  onDragEnd?: (position: [number, number]) => void;
}

export declare const Map: React.FC<MapProps>;
export declare const Marker: React.FC<MarkerProps>;
