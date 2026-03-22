/**
 * basiraui/clipboard — Clipboard Access
 */

/** Read plain text from the clipboard. */
export function readText(): Promise<string>;

/** Write plain text to the clipboard. */
export function writeText(text: string): Promise<void>;

/** Read an image from the clipboard as a PNG buffer. Returns null if no image. */
export function readImage(): Promise<Uint8Array | null>;

/** Write a PNG image buffer to the clipboard. */
export function writeImage(data: Uint8Array): Promise<void>;

/** Check whether the clipboard currently contains text. */
export function hasText(): Promise<boolean>;

/** Check whether the clipboard currently contains an image. */
export function hasImage(): Promise<boolean>;

/** Clear the clipboard contents. */
export function clear(): Promise<void>;
