/**
 * basiraui/window — Window Management
 */

export interface WindowOptions {
  title?: string;
  width?: number;
  height?: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
  x?: number;
  y?: number;
  resizable?: boolean;
  fullscreen?: boolean;
  alwaysOnTop?: boolean;
  decorations?: boolean;
  transparent?: boolean;
  visible?: boolean;
  /** URL or file path to load in the window. */
  url?: string;
}

export interface WindowHandle {
  /** Unique window identifier. */
  readonly id: string;

  /** Set the window title. */
  setTitle(title: string): Promise<void>;

  /** Resize the window. */
  setSize(width: number, height: number): Promise<void>;

  /** Get the current window size. */
  getSize(): Promise<{ width: number; height: number }>;

  /** Move the window to a position. */
  setPosition(x: number, y: number): Promise<void>;

  /** Get the current window position. */
  getPosition(): Promise<{ x: number; y: number }>;

  /** Minimize the window. */
  minimize(): Promise<void>;

  /** Maximize the window. */
  maximize(): Promise<void>;

  /** Restore the window from minimized/maximized state. */
  restore(): Promise<void>;

  /** Close the window. */
  close(): Promise<void>;

  /** Show the window (if hidden). */
  show(): Promise<void>;

  /** Hide the window. */
  hide(): Promise<void>;

  /** Focus the window. */
  focus(): Promise<void>;

  /** Set always-on-top mode. */
  setAlwaysOnTop(flag: boolean): Promise<void>;

  /** Enter fullscreen mode. */
  setFullscreen(flag: boolean): Promise<void>;

  /** Check if the window is visible. */
  isVisible(): Promise<boolean>;

  /** Check if the window is maximized. */
  isMaximized(): Promise<boolean>;

  /** Check if the window is minimized. */
  isMinimized(): Promise<boolean>;

  /** Check if the window is fullscreen. */
  isFullscreen(): Promise<boolean>;

  /** Listen for window events. Returns an unsubscribe function. */
  on(
    event: "close" | "focus" | "blur" | "resize" | "move" | "minimize" | "maximize",
    callback: () => void,
  ): () => void;
}

/** Get the current (main) window handle. */
export function getCurrent(): WindowHandle;

/** Get all open window handles. */
export function getAll(): WindowHandle[];

/** Create a new window. */
export function create(label: string, options?: WindowOptions): Promise<WindowHandle>;
