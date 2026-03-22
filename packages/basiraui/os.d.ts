/**
 * basiraui/os — Operating System Information
 */

export type Platform = "windows" | "macos" | "linux";
export type Arch = "x64" | "arm64";

/** Current platform. */
export function platform(): Platform;

/** CPU architecture. */
export function arch(): Arch;

/** OS version string (e.g. "10.0.22621"). */
export function version(): string;

/** OS hostname. */
export function hostname(): string;

/** Current user's username. */
export function username(): string;

/** Get an environment variable (returns undefined if not set). */
export function getEnv(key: string): string | undefined;

/** Set an environment variable for the current process. */
export function setEnv(key: string, value: string): void;

/** Get all environment variables. */
export function allEnv(): Record<string, string>;

/** Total system memory in bytes. */
export function totalMemory(): number;

/** Free system memory in bytes. */
export function freeMemory(): number;

/** Number of logical CPU cores. */
export function cpuCount(): number;

/** System uptime in seconds. */
export function uptime(): number;

/** Current locale string (e.g. "en-US"). */
export function locale(): string;

/**
 * Execute a shell command and return the output.
 * @param command - The command to run.
 * @param options - Optional working directory and environment overrides.
 */
export function exec(
  command: string,
  options?: { cwd?: string; env?: Record<string, string> },
): Promise<{ stdout: string; stderr: string; exitCode: number }>;
