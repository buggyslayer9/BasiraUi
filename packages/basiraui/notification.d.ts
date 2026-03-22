/**
 * basiraui/notification — Desktop Notifications
 */

export interface NotificationOptions {
  title: string;
  body?: string;
  icon?: string;
  /** Sound to play. true = default system sound. */
  sound?: boolean | string;
  /** Auto-dismiss after ms. Default: OS decides. */
  timeout?: number;
  /** Action buttons (macOS / Windows 10+). */
  actions?: { id: string; label: string }[];
}

export interface NotificationHandle {
  /** Close the notification. */
  close(): void;
  /** Listen for user interaction. */
  on(event: "click" | "close" | "action", callback: (actionId?: string) => void): () => void;
}

/** Request permission to display notifications (returns true if granted). */
export function requestPermission(): Promise<boolean>;

/** Check if notification permission is granted. */
export function isPermissionGranted(): Promise<boolean>;

/** Display an OS desktop notification. */
export function show(options: NotificationOptions): NotificationHandle;
