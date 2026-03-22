/**
 * basiraui/fs — File System Operations
 *
 * Cross-platform file system access scoped to the app's allowed directories.
 */

export interface FileInfo {
  name: string;
  path: string;
  size: number;
  isFile: boolean;
  isDirectory: boolean;
  isSymlink: boolean;
  createdAt: Date;
  modifiedAt: Date;
  readonly: boolean;
}

export interface ReadOptions {
  encoding?: "utf-8" | "binary" | "base64";
}

export interface WriteOptions {
  encoding?: "utf-8" | "binary" | "base64";
  /** Create intermediate directories if they don't exist. */
  recursive?: boolean;
  /** If true, append instead of overwrite. */
  append?: boolean;
}

export interface WatchOptions {
  /** Watch subdirectories recursively. Default: false */
  recursive?: boolean;
  /** Debounce interval in ms. Default: 100 */
  debounceMs?: number;
}

export interface WatchEvent {
  type: "create" | "modify" | "delete" | "rename";
  path: string;
  /** Previous path (only present for "rename" events) */
  oldPath?: string;
}

/** Read a file as a string. */
export function readTextFile(path: string, options?: ReadOptions): Promise<string>;

/** Read a file as a binary buffer. */
export function readBinaryFile(path: string): Promise<Uint8Array>;

/** Write string content to a file. */
export function writeTextFile(path: string, content: string, options?: WriteOptions): Promise<void>;

/** Write binary content to a file. */
export function writeBinaryFile(path: string, content: Uint8Array, options?: WriteOptions): Promise<void>;

/** Check if a file or directory exists. */
export function exists(path: string): Promise<boolean>;

/** Create a directory (and parents if `recursive` is true). */
export function mkdir(path: string, options?: { recursive?: boolean }): Promise<void>;

/** Remove a file. */
export function remove(path: string): Promise<void>;

/** Remove a directory (optionally recursively). */
export function removeDir(path: string, options?: { recursive?: boolean }): Promise<void>;

/** Rename / move a file or directory. */
export function rename(oldPath: string, newPath: string): Promise<void>;

/** Copy a file. */
export function copyFile(src: string, dest: string): Promise<void>;

/** List entries in a directory. */
export function readDir(path: string): Promise<FileInfo[]>;

/** Get metadata about a file or directory. */
export function stat(path: string): Promise<FileInfo>;

/**
 * Watch a path for changes. Returns an unsubscribe function.
 */
export function watch(
  path: string,
  callback: (event: WatchEvent) => void,
  options?: WatchOptions,
): Promise<() => void>;
