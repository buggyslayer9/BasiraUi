/**
 * @basiraui/printer — Print Support
 */

export interface PrintOptions {
  /** Printer name. Uses default if omitted. */
  printer?: string;
  copies?: number;
  color?: boolean;
  landscape?: boolean;
  paperSize?: "A4" | "Letter" | "Legal";
  margins?: { top?: number; right?: number; bottom?: number; left?: number };
  /** Page range, e.g. "1-3,5". */
  pages?: string;
}

/** List available printers. */
export function listPrinters(): Promise<{ name: string; isDefault: boolean }[]>;

/** Print an HTML string. */
export function printHtml(html: string, options?: PrintOptions): Promise<void>;

/** Print a file (PDF, image, or text). */
export function printFile(path: string, options?: PrintOptions): Promise<void>;

/** Show the OS print dialog for the current window content. */
export function showPrintDialog(options?: PrintOptions): Promise<boolean>;
