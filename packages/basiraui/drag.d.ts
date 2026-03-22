/**
 * basiraui/drag — Drag-and-Drop File Handling
 */

export interface DragItem {
  /** Absolute file path. */
  path: string;
  /** MIME type (if determinable). */
  mimeType?: string;
  /** File name. */
  name: string;
  /** File size in bytes. */
  size: number;
}

export interface DropEvent {
  /** List of dropped items. */
  items: DragItem[];
  /** Drop position relative to the window. */
  position: { x: number; y: number };
}

export interface DragStartOptions {
  /** Files to make available for external drop targets. */
  files: string[];
  /** Drag icon (path to an image). */
  icon?: string;
}

/**
 * Listen for external files dropped onto the window.
 * Returns an unsubscribe function.
 */
export function onDrop(callback: (event: DropEvent) => void): () => void;

/**
 * Listen for drag-over events (files hovering above the window).
 */
export function onDragOver(callback: (event: { position: { x: number; y: number } }) => void): () => void;

/**
 * Listen for drag-leave events.
 */
export function onDragLeave(callback: () => void): () => void;

/**
 * Start an outbound drag operation from the app (e.g., drag a file to the desktop).
 */
export function startDrag(options: DragStartOptions): Promise<void>;
