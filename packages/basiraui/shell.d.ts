/**
 * basiraui/shell — OS Shell Integration
 */

/** Open a URL in the user's default browser. */
export function openUrl(url: string): Promise<void>;

/** Open a file or folder in the default OS application. */
export function openPath(path: string): Promise<void>;

/** Reveal a file in the OS file manager (Finder / Explorer). */
export function showInFolder(path: string): Promise<void>;
