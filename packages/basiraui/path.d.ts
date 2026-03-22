/**
 * basiraui/path — Cross-platform Path Utilities
 */

/** Join path segments with the platform separator. */
export function join(...segments: string[]): string;

/** Resolve an absolute path from segments. */
export function resolve(...segments: string[]): string;

/** Return the directory name of a path. */
export function dirname(p: string): string;

/** Return the base name of a path. */
export function basename(p: string, ext?: string): string;

/** Return the file extension (including the dot). */
export function extname(p: string): string;

/** Normalize a path (resolve `.` and `..`). */
export function normalize(p: string): string;

/** Check if a path is absolute. */
export function isAbsolute(p: string): boolean;

/** Return the relative path from `from` to `to`. */
export function relative(from: string, to: string): string;

/** The platform-specific path separator (`/` or `\\`). */
export const sep: string;

/** The platform-specific path delimiter (`:` or `;`). */
export const delimiter: string;

// ── Well-known directories ─────────────────────────────────────────────────

/** The user's home directory. */
export function homeDir(): Promise<string>;

/** Application data directory (per-user). */
export function appDataDir(): Promise<string>;

/** Application config directory. */
export function appConfigDir(): Promise<string>;

/** Application cache directory. */
export function appCacheDir(): Promise<string>;

/** Temporary directory. */
export function tempDir(): Promise<string>;

/** Desktop directory. */
export function desktopDir(): Promise<string>;

/** Documents directory. */
export function documentsDir(): Promise<string>;

/** Downloads directory. */
export function downloadsDir(): Promise<string>;
