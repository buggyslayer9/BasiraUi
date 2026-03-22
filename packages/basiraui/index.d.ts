/**
 * BasiraUI — Core Framework API
 *
 * بصيرة — Vision/Insight
 * A fast, cross-platform desktop UI framework for Python, JavaScript, C, and Rust.
 */

// ── IPC Bridge ──────────────────────────────────────────────────────────────

export interface IpcBridge {
  /**
   * Register a handler for incoming IPC calls from the backend.
   * @param channel - unique channel name
   * @param handler - async callback that receives arbitrary args and returns a value
   */
  handle<T = unknown, R = unknown>(
    channel: string,
    handler: (...args: T[]) => R | Promise<R>,
  ): void;

  /**
   * Remove a previously registered handler.
   */
  removeHandler(channel: string): void;

  /**
   * Send a fire-and-forget message to the backend.
   */
  send(channel: string, ...args: unknown[]): void;

  /**
   * Listen for messages sent from the backend.
   */
  on(channel: string, listener: (...args: unknown[]) => void): () => void;
}

/**
 * Invoke a backend handler registered via `basiraui.ipc.handle()`.
 * @returns a promise that resolves with the handler's return value
 */
export function invoke<R = unknown>(channel: string, ...args: unknown[]): Promise<R>;

/** The IPC bridge instance. */
export const ipc: IpcBridge;

// ── App Lifecycle ───────────────────────────────────────────────────────────

export interface AppInfo {
  name: string;
  version: string;
  dataDir: string;
  configDir: string;
  cacheDir: string;
}

/** Retrieve metadata about the running application. */
export function getAppInfo(): AppInfo;

// ── Re-exports ──────────────────────────────────────────────────────────────
// Submodule re-exports for convenience

export * as fs from "basiraui/fs";
export * as path from "basiraui/path";
export * as os from "basiraui/os";
export * as window from "basiraui/window";
export * as dialog from "basiraui/dialog";
export * as clipboard from "basiraui/clipboard";
export * as shell from "basiraui/shell";
export * as notification from "basiraui/notification";
export * as tray from "basiraui/tray";
export * as updater from "basiraui/updater";
export * as store from "basiraui/store";
export * as http from "basiraui/http";
export * as crypto from "basiraui/crypto";
export * as log from "basiraui/log";
export * as process from "basiraui/process";
export * as screen from "basiraui/screen";
export * as hotkey from "basiraui/hotkey";
export * as drag from "basiraui/drag";
