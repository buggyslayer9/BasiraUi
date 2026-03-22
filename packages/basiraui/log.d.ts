/**
 * basiraui/log — Structured Logging
 */

export type LogLevel = "trace" | "debug" | "info" | "warn" | "error" | "fatal";

export interface LogOptions {
  /** Minimum level to emit. Default: "info" */
  level?: LogLevel;
  /** Write logs to a file in addition to console. */
  file?: string;
  /** Maximum log file size in bytes before rotation. Default: 5MB */
  maxFileSize?: number;
  /** Number of rotated files to keep. Default: 3 */
  maxFiles?: number;
}

/** Configure the logger. Call once at app startup. */
export function configure(options: LogOptions): void;

/** Log a trace-level message. */
export function trace(message: string, ...args: unknown[]): void;

/** Log a debug-level message. */
export function debug(message: string, ...args: unknown[]): void;

/** Log an info-level message. */
export function info(message: string, ...args: unknown[]): void;

/** Log a warning-level message. */
export function warn(message: string, ...args: unknown[]): void;

/** Log an error-level message. */
export function error(message: string, ...args: unknown[]): void;

/** Log a fatal-level message. */
export function fatal(message: string, ...args: unknown[]): void;
