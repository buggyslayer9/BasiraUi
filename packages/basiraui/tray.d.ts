/**
 * basiraui/tray — System Tray
 */

export interface TrayMenuItem {
  label: string;
  id?: string;
  enabled?: boolean;
  checked?: boolean;
  /** Submenu items. */
  submenu?: TrayMenuItem[];
  /** Separator. */
  type?: "normal" | "separator" | "checkbox";
}

export interface TrayOptions {
  /** Path to the tray icon (PNG recommended, 16×16 or 32×32). */
  icon: string;
  /** Tooltip text shown on hover. */
  tooltip?: string;
  /** Context menu items. */
  menu?: TrayMenuItem[];
}

export interface TrayHandle {
  /** Update the tray icon. */
  setIcon(iconPath: string): void;

  /** Update the tooltip. */
  setTooltip(text: string): void;

  /** Replace the context menu. */
  setMenu(items: TrayMenuItem[]): void;

  /** Listen for tray events. */
  on(event: "click" | "double-click" | "menu-click", callback: (menuItemId?: string) => void): () => void;

  /** Remove the tray icon. */
  destroy(): void;
}

/** Create a system tray icon. */
export function create(options: TrayOptions): TrayHandle;
