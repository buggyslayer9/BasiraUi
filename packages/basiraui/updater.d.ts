/**
 * basiraui/updater — Auto-Update
 */

export interface UpdateInfo {
  version: string;
  releaseDate: string;
  releaseNotes?: string;
  downloadUrl: string;
}

export interface UpdaterOptions {
  /** URL of the update manifest (JSON). */
  url: string;
  /** Check interval in seconds. Default: 3600 (1 hour). */
  interval?: number;
  /** If true, download and install silently. Default: false. */
  silent?: boolean;
}

/** Check for available updates. Returns null if up to date. */
export function checkForUpdates(): Promise<UpdateInfo | null>;

/** Download the latest update (returns progress events). */
export function downloadUpdate(
  onProgress?: (percent: number) => void,
): Promise<void>;

/** Install the downloaded update and restart the app. */
export function installUpdate(): Promise<never>;

/** Configure the auto-updater. */
export function configure(options: UpdaterOptions): void;

/** Listen for updater lifecycle events. */
export function on(
  event: "checking" | "available" | "not-available" | "downloading" | "downloaded" | "error",
  callback: (data?: UpdateInfo | Error) => void,
): () => void;
