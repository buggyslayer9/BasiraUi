/**
 * BasiraUI Platform Adapter
 *
 * Detects the current operating system and provides a unified
 * abstraction layer for platform-specific operations.
 *
 * PRD §7.1 — Native OS Rendering Layer
 */

import { platform as osPlatform, arch as osArch, release } from "node:os";

/**
 * @typedef {"windows"|"macos"|"linux"} Platform
 * @typedef {"x64"|"arm64"} Arch
 */

export class PlatformAdapter {
  #os;
  #arch;
  #version;

  constructor() {
    this.#os = this.#detectOS();
    this.#arch = this.#detectArch();
    this.#version = release();
  }

  get os() { return this.#os; }
  get arch() { return this.#arch; }
  get version() { return this.#version; }

  /**
   * Get the native rendering backend for this platform.
   * @returns {{ windowApi: string, graphicsApi: string, a11yApi: string }}
   */
  getNativeApis() {
    switch (this.#os) {
      case "windows":
        return {
          windowApi: "Win32",
          graphicsApi: "Direct2D / Direct3D 12",
          a11yApi: "UI Automation (UIA)",
        };
      case "macos":
        return {
          windowApi: "Cocoa (AppKit)",
          graphicsApi: "Core Graphics / Metal",
          a11yApi: "NSAccessibility",
        };
      case "linux":
        return {
          windowApi: "GTK4",
          graphicsApi: "Cairo / Vulkan",
          a11yApi: "ATK / AT-SPI2",
        };
      default:
        throw new Error(`Unsupported platform: ${osPlatform()}`);
    }
  }

  /**
   * Get standard application directories for this platform.
   */
  getAppDirs(appName) {
    const home = process.env.HOME || process.env.USERPROFILE || "";
    switch (this.#os) {
      case "windows":
        return {
          data: `${process.env.APPDATA}\\${appName}`,
          config: `${process.env.APPDATA}\\${appName}\\config`,
          cache: `${process.env.LOCALAPPDATA}\\${appName}\\cache`,
          logs: `${process.env.LOCALAPPDATA}\\${appName}\\logs`,
        };
      case "macos":
        return {
          data: `${home}/Library/Application Support/${appName}`,
          config: `${home}/Library/Preferences/${appName}`,
          cache: `${home}/Library/Caches/${appName}`,
          logs: `${home}/Library/Logs/${appName}`,
        };
      case "linux":
        return {
          data: `${process.env.XDG_DATA_HOME || `${home}/.local/share`}/${appName}`,
          config: `${process.env.XDG_CONFIG_HOME || `${home}/.config`}/${appName}`,
          cache: `${process.env.XDG_CACHE_HOME || `${home}/.cache`}/${appName}`,
          logs: `${process.env.XDG_STATE_HOME || `${home}/.local/state`}/${appName}/logs`,
        };
    }
  }

  /**
   * Check if the platform supports a specific feature.
   */
  supports(feature) {
    const featureMap = {
      "system-tray": true,
      "native-notifications": true,
      "global-shortcuts": true,
      "touch-bar": this.#os === "macos",
      "jump-list": this.#os === "windows",
      "unity-launcher": this.#os === "linux",
      "dark-mode-detection": true,
    };
    return featureMap[feature] ?? false;
  }

  #detectOS() {
    const p = osPlatform();
    if (p === "win32") return "windows";
    if (p === "darwin") return "macos";
    if (p === "linux") return "linux";
    return p;
  }

  #detectArch() {
    const a = osArch();
    if (a === "x64" || a === "x86_64") return "x64";
    if (a === "arm64" || a === "aarch64") return "arm64";
    return a;
  }
}

/** Detect and return the current platform info. */
export function detectPlatform() {
  return new PlatformAdapter();
}
