/**
 * basiraui/screen — Screen & Display Information
 */

export interface DisplayInfo {
  id: number;
  label: string;
  width: number;
  height: number;
  scaleFactor: number;
  isPrimary: boolean;
  bounds: { x: number; y: number; width: number; height: number };
  workArea: { x: number; y: number; width: number; height: number };
}

/** Get info about the primary display. */
export function getPrimary(): Promise<DisplayInfo>;

/** Get info about all connected displays. */
export function getAll(): Promise<DisplayInfo[]>;

/** Get the display that contains the given point. */
export function getDisplayAtPoint(x: number, y: number): Promise<DisplayInfo | null>;

/** Get the current cursor position. */
export function getCursorPosition(): Promise<{ x: number; y: number }>;

/** Listen for display changes. Returns an unsubscribe function. */
export function onChange(callback: (displays: DisplayInfo[]) => void): () => void;
