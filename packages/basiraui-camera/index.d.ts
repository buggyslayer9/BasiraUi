/**
 * @basiraui/camera — Webcam / Camera Access
 */

export interface CameraDevice {
  id: string;
  label: string;
}

export interface CameraStream {
  /** Capture a still frame as a PNG buffer. */
  captureFrame(): Promise<Uint8Array>;
  /** Stop the camera stream. */
  stop(): void;
  /** Whether the stream is currently active. */
  readonly active: boolean;
}

/** List available camera devices. */
export function listDevices(): Promise<CameraDevice[]>;

/** Open a camera stream (returns a handle for frame capture). */
export function open(deviceId?: string, options?: { width?: number; height?: number }): Promise<CameraStream>;
