/**
 * BasiraUI Webview Integration Layer
 *
 * Manages a native webview window and injects rendered HTML/CSS.
 * Uses the OS's built-in webview (WebView2 on Windows, WebKit on macOS/Linux).
 *
 * This is the "non-Chromium" rendering approach — same as Tauri.
 * Binary overhead: ~2-4MB vs Electron's ~150MB.
 *
 * In production, this uses `webview-node` or a similar native webview binding.
 * This file provides the integration API.
 */

import { EventEmitter } from "node:events";

export class WebviewRenderer extends EventEmitter {
  #webview = null;
  #html = "";
  #css = "";
  #ipcBridge = null;

  /**
   * @param {Object} options
   * @param {string} options.title
   * @param {number} options.width
   * @param {number} options.height
   * @param {boolean} [options.debug]
   */
  constructor(options) {
    super();
    this.options = {
      title: options.title ?? "BasiraUI App",
      width: options.width ?? 1024,
      height: options.height ?? 768,
      debug: options.debug ?? false,
    };
  }

  /**
   * Connect an IPC bridge for frontend ↔ backend communication.
   * @param {import('../ipc/bridge.js').IpcBridge} bridge
   */
  connectIpc(bridge) {
    this.#ipcBridge = bridge;
  }

  /**
   * Set the HTML content to render.
   * @param {string} html
   */
  setHTML(html) {
    this.#html = html;
    this.#updateWebview();
  }

  /**
   * Set the CSS styles (typically from .bss → CSS conversion).
   * @param {string} css
   */
  setCSS(css) {
    this.#css = css;
  }

  /**
   * Load an HTML file into the webview.
   * @param {string} filePath - Path to an .html file.
   */
  async loadFile(filePath) {
    const { readFileSync } = await import("node:fs");
    const html = readFileSync(filePath, "utf-8");
    this.setHTML(html);
  }

  /**
   * Build the full HTML document with injected CSS, IPC bridge script, and user HTML.
   * @returns {string}
   */
  buildDocument() {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${this.options.title}</title>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    /* BasiraUI Reset */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Nunito', 'DIN Rounded', 'SF Pro Rounded', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      background: #ffffff;
      color: #3c3c3c;
    }

    /* User / Theme CSS */
    ${this.#css}
  </style>
</head>
<body>
  ${this.#html}

  <script>
    // BasiraUI IPC Bridge (Frontend Side)
    window.__basiraui = {
      invoke: async function(channel, ...args) {
        return new Promise((resolve, reject) => {
          const id = Math.random().toString(36).slice(2);
          window.__basiraui._pending = window.__basiraui._pending || {};
          window.__basiraui._pending[id] = { resolve, reject };

          // Send to backend via webview binding
          if (window.__basiraui_ipc_send) {
            window.__basiraui_ipc_send(JSON.stringify({ id, channel, args }));
          } else {
            reject(new Error('IPC not connected'));
          }
        });
      },
      on: function(channel, callback) {
        window.addEventListener('basiraui:' + channel, (e) => callback(e.detail));
      },
    };
  </script>
</body>
</html>`;
  }

  /**
   * Create and show the native webview window.
   * In production, this calls the native webview library.
   */
  async show() {
    const document = this.buildDocument();

    // In production, this would be:
    // const webview = new Webview(this.options.debug);
    // webview.title = this.options.title;
    // webview.size = { width: this.options.width, height: this.options.height };
    // webview.html = document;
    // webview.run();

    this.emit("ready", { title: this.options.title, document });
    console.log(`[basiraui] Webview ready: "${this.options.title}" (${this.options.width}x${this.options.height})`);
    return this;
  }

  #updateWebview() {
    if (this.#webview) {
      // In production: this.#webview.eval(`document.body.innerHTML = ...`)
      this.emit("update", { html: this.#html });
    }
  }

  destroy() {
    if (this.#webview) {
      // In production: this.#webview.destroy()
      this.#webview = null;
    }
    this.emit("destroy");
  }
}

/**
 * Create a webview renderer instance.
 * @param {Object} options
 */
export function createWebviewRenderer(options = {}) {
  return new WebviewRenderer(options);
}
