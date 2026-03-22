/**
 * @basiraui/pdf — PDF Generation & Reading
 */

export interface PdfDocument {
  /** Number of pages. */
  readonly pageCount: number;
  /** Get text content of a page (1-indexed). */
  getPageText(page: number): Promise<string>;
  /** Render a page to a PNG buffer. */
  renderPage(page: number, options?: { scale?: number }): Promise<Uint8Array>;
  /** Close and free resources. */
  close(): void;
}

export interface PdfGeneratorOptions {
  pageSize?: "A4" | "Letter" | "Legal";
  orientation?: "portrait" | "landscape";
  margins?: { top?: number; right?: number; bottom?: number; left?: number };
}

/** Open and parse an existing PDF file. */
export function open(path: string): Promise<PdfDocument>;

/** Generate a PDF from HTML string and save to path. */
export function fromHtml(html: string, destPath: string, options?: PdfGeneratorOptions): Promise<void>;

/** Generate a PDF from a URL and save to path. */
export function fromUrl(url: string, destPath: string, options?: PdfGeneratorOptions): Promise<void>;
