/**
 * basiraui/dialog — Native OS Dialogs
 */

export interface OpenDialogOptions {
  title?: string;
  defaultPath?: string;
  /** File type filters, e.g. [{ name: "Images", extensions: ["png", "jpg"] }] */
  filters?: { name: string; extensions: string[] }[];
  /** Allow selecting multiple files. Default: false */
  multiple?: boolean;
  /** Allow selecting directories. Default: false */
  directory?: boolean;
}

export interface SaveDialogOptions {
  title?: string;
  defaultPath?: string;
  filters?: { name: string; extensions: string[] }[];
}

export interface MessageDialogOptions {
  title?: string;
  message: string;
  detail?: string;
  type?: "info" | "warning" | "error";
  buttons?: string[];
  /** Index of the default button (0-based). */
  defaultButton?: number;
  /** Index of the cancel button (0-based). */
  cancelButton?: number;
}

export interface ConfirmDialogOptions {
  title?: string;
  message: string;
  detail?: string;
  okLabel?: string;
  cancelLabel?: string;
}

/**
 * Show a native file open dialog.
 * @returns selected file paths, or null if cancelled.
 */
export function open(options?: OpenDialogOptions): Promise<string[] | null>;

/**
 * Show a native file save dialog.
 * @returns selected file path, or null if cancelled.
 */
export function save(options?: SaveDialogOptions): Promise<string | null>;

/**
 * Show a native message box.
 * @returns the index of the button clicked.
 */
export function message(options: MessageDialogOptions): Promise<number>;

/**
 * Show a native confirmation dialog (OK / Cancel).
 * @returns true if the user clicked OK.
 */
export function confirm(options: ConfirmDialogOptions): Promise<boolean>;

/**
 * Show a native prompt dialog for text input.
 * @returns the entered text, or null if cancelled.
 */
export function prompt(options: {
  title?: string;
  message: string;
  defaultValue?: string;
  placeholder?: string;
}): Promise<string | null>;
