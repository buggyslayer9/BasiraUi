/**
 * BasiraUI Window Manager
 *
 * Abstracts native window creation and management across platforms.
 * In production, this delegates to platform-specific adapters
 * (Win32, Cocoa, GTK). This skeleton provides the unified API.
 *
 * PRD §7.1
 */

import { EventEmitter } from "node:events";
import { randomUUID } from "node:crypto";

export class WindowManager extends EventEmitter {
  /** @type {Map<string, WindowHandle>} */
  #windows = new Map();

  /** @type {WindowHandle|null} */
  #mainWindow = null;

  /**
   * Create a new window.
   * @param {import('../types.js').WindowConfig} options
   * @returns {Promise<WindowHandle>}
   */
  async create(options = {}) {
    const id = randomUUID();
    const handle = new WindowHandle(id, {
      title: options.title ?? "BasiraUI",
      width: options.width ?? 1024,
      height: options.height ?? 768,
      minWidth: options.minWidth ?? 200,
      minHeight: options.minHeight ?? 200,
      maxWidth: options.maxWidth ?? Infinity,
      maxHeight: options.maxHeight ?? Infinity,
      x: options.x,
      y: options.y,
      resizable: options.resizable ?? true,
      fullscreen: options.fullscreen ?? false,
      alwaysOnTop: options.alwaysOnTop ?? false,
      decorations: options.decorations ?? true,
      transparent: options.transparent ?? false,
      
      // OS-specific enhancements (Phase 9)
      windows: {
        mica: options.windows?.mica ?? false,
        acrylic: options.windows?.acrylic ?? false,
      },
      macOS: {
        titleBarStyle: options.macOS?.titleBarStyle ?? "default", // hidden, hiddenInset, transparent
        trafficLightPosition: options.macOS?.trafficLightPosition ?? null, // {x, y}
      },
      linux: {
        gtkTheme: options.linux?.gtkTheme ?? null,
      }
    });

    this.#windows.set(id, handle);

    if (!this.#mainWindow) {
      this.#mainWindow = handle;
    }

    handle.on("close", () => {
      this.#windows.delete(id);
      this.emit("window-closed", id);

      if (this.#windows.size === 0) {
        this.emit("all-windows-closed");
      }
    });

    this.emit("window-created", handle);
    return handle;
  }

  /** Get the main window. */
  getMain() {
    return this.#mainWindow;
  }

  /** Get a window by ID. */
  get(id) {
    return this.#windows.get(id) ?? null;
  }

  /** Get all windows. */
  getAll() {
    return Array.from(this.#windows.values());
  }

  /** Close all windows. */
  async closeAll() {
    const promises = this.getAll().map((w) => w.close());
    await Promise.all(promises);
  }
}

/**
 * Represents a single native window.
 */
export class WindowHandle extends EventEmitter {
  #id;
  #state;

  constructor(id, options) {
    super();
    this.#id = id;
    this.#state = {
      ...options,
      visible: true,
      maximized: false,
      minimized: false,
      focused: true,
    };
  }

  get id() {
    return this.#id;
  }

  // ── Getters ─────────────────────────────────────────────────────────────

  async getSize() {
    return { width: this.#state.width, height: this.#state.height };
  }

  async getPosition() {
    return { x: this.#state.x ?? 0, y: this.#state.y ?? 0 };
  }

  async isVisible() { return this.#state.visible; }
  async isMaximized() { return this.#state.maximized; }
  async isMinimized() { return this.#state.minimized; }
  async isFullscreen() { return this.#state.fullscreen; }

  // ── Setters ─────────────────────────────────────────────────────────────

  async setTitle(title) {
    this.#state.title = title;
    this.emit("title-changed", title);
    // Native: platform.setWindowTitle(this.#id, title)
  }

  async setSize(width, height) {
    this.#state.width = Math.max(this.#state.minWidth, Math.min(width, this.#state.maxWidth));
    this.#state.height = Math.max(this.#state.minHeight, Math.min(height, this.#state.maxHeight));
    this.emit("resize", { width: this.#state.width, height: this.#state.height });
  }

  async setPosition(x, y) {
    this.#state.x = x;
    this.#state.y = y;
    this.emit("move", { x, y });
  }

  async setAlwaysOnTop(flag) {
    this.#state.alwaysOnTop = flag;
  }

  async setFullscreen(flag) {
    this.#state.fullscreen = flag;
    this.emit(flag ? "enter-fullscreen" : "leave-fullscreen");
  }

  // ── Actions ─────────────────────────────────────────────────────────────

  async minimize() {
    this.#state.minimized = true;
    this.#state.maximized = false;
    this.emit("minimize");
  }

  async maximize() {
    this.#state.maximized = true;
    this.#state.minimized = false;
    this.emit("maximize");
  }

  async restore() {
    this.#state.minimized = false;
    this.#state.maximized = false;
    this.emit("restore");
  }

  async show() {
    this.#state.visible = true;
    this.emit("show");
  }

  async hide() {
    this.#state.visible = false;
    this.emit("hide");
  }

  async focus() {
    this.#state.focused = true;
    this.emit("focus");
  }

  async close() {
    this.emit("close");
    this.removeAllListeners();
  }
}

// ── Factory ───────────────────────────────────────────────────────────────

const _manager = new WindowManager();

/**
 * Create a window using the default manager.
 * @param {import('../types.js').WindowConfig} options
 */
export async function createWindow(options) {
  return _manager.create(options);
}

export { _manager as windowManager };
