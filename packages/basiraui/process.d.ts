/**
 * basiraui/process — App Lifecycle & Process Control
 */

/** Exit the application with an optional exit code. */
export function exit(code?: number): never;

/** Restart the application. */
export function restart(): never;

/** Get the current process ID. */
export function pid(): number;

/** Get command-line arguments passed to the app. */
export function argv(): string[];

/** Get the current working directory. */
export function cwd(): string;

/** Listen for app lifecycle events. Returns an unsubscribe function. */
export function on(
  event: "before-quit" | "will-quit" | "window-all-closed" | "second-instance",
  callback: (event: { preventDefault(): void }) => void,
): () => void;

/** Run a function when the app is ready. */
export function onReady(callback: () => void | Promise<void>): void;
