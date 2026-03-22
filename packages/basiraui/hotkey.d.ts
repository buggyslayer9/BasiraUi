/**
 * basiraui/hotkey — Global Keyboard Shortcuts
 */

export interface HotkeyOptions {
  /** The key combination, e.g. "Ctrl+Shift+P", "CmdOrCtrl+Q". */
  accelerator: string;
  /** Description (for accessibility / DevTools). */
  description?: string;
}

export interface HotkeyHandle {
  /** Unregister this hotkey. */
  unregister(): void;
  /** Check if the hotkey is currently registered. */
  isRegistered(): boolean;
}

/**
 * Register a global keyboard shortcut.
 * @param accelerator - Key combination (e.g. "CmdOrCtrl+Shift+P").
 * @param callback - Function invoked when the shortcut is pressed.
 */
export function register(
  accelerator: string,
  callback: () => void,
): HotkeyHandle;

/**
 * Register with full options.
 */
export function register(
  options: HotkeyOptions,
  callback: () => void,
): HotkeyHandle;

/** Unregister all global hotkeys. */
export function unregisterAll(): void;

/** Check if a specific accelerator is already registered. */
export function isRegistered(accelerator: string): boolean;
