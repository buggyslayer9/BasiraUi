/**
 * BasiraUI Core Runtime — Entry Point
 *
 * This module bootstraps the BasiraUI runtime:
 *   1. Initializes the IPC bridge between frontend and backend processes
 *   2. Creates the native window via the webview renderer
 *   3. Loads the .bss theme and injects styles
 *   4. Loads the font subsystem
 */

export { IpcBridge, createIpcBridge } from "./ipc/bridge.js";
export { WindowManager, createWindow } from "./window/manager.js";
export { Renderer, createRenderer } from "./renderer/index.js";
export { WebviewRenderer, createWebviewRenderer } from "./renderer/webview.js";
export { FontManager } from "./renderer/font.js";
export { PlatformAdapter, detectPlatform } from "./platform/adapter.js";
export { parseBss, resolveVars, resolveThemeVars } from "./styling/parser.js";
export { loadBssFile, loadTheme } from "./styling/loader.js";
export { mergeThemes, themeToCss } from "./styling/merge.js";

/**
 * Bootstrap the full BasiraUI runtime.
 *
 * @param {import('./types.js').RuntimeConfig} config
 */
export async function bootstrap(config) {
  const { detectPlatform: detect } = await import("./platform/adapter.js");
  const { createIpcBridge: createIpc } = await import("./ipc/bridge.js");
  const { createWebviewRenderer: createWv } = await import("./renderer/webview.js");

  const platform = detect();
  console.log(`[basiraui] Bootstrapping on ${platform.os}/${platform.arch}`);

  // 1. IPC Bridge
  const ipc = createIpc(config.ipc);
  console.log("[basiraui] IPC bridge ready");

  // 2. Load .bss theme if configured
  let themeCss = "";
  if (config.theme) {
    try {
      const { loadTheme: lt } = await import("./styling/loader.js");
      const { themeToCss: toCss } = await import("./styling/merge.js");
      const theme = lt(config.theme, { activeTheme: config.activeTheme });
      themeCss = toCss(theme);
      console.log(`[basiraui] Theme loaded: ${config.theme}`);
    } catch (err) {
      console.warn(`[basiraui] Failed to load theme: ${err.message}`);
    }
  }

  // 3. Webview Window
  const webview = createWv({
    title: config.appName ?? "BasiraUI App",
    width: config.window?.width ?? 1024,
    height: config.window?.height ?? 768,
    debug: config.debug ?? false,
  });

  webview.connectIpc(ipc);
  webview.setCSS(themeCss);

  // Load entry HTML if provided
  if (config.entry) {
    await webview.loadFile(config.entry);
  }

  console.log(`[basiraui] Window created: "${config.appName ?? "BasiraUI App"}"`);

  return { ipc, webview, platform, themeCss };
}

// ── Direct Execution ────────────────────────────────────────────────────────
import url from "node:url";

if (import.meta.url === url.pathToFileURL(process.argv[1]).href) {
  // Simple argv parser since we don't want to bundle large deps just for the runtime
  const args = {};
  for (let i = 2; i < process.argv.length; i++) {
    const arg = process.argv[i];
    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const val = process.argv[i + 1];
      if (val && !val.startsWith("--")) {
        args[key] = val;
        i++;
      } else {
        args[key] = "true";
      }
    }
  }

  bootstrap({
    appName: args["app-name"],
    entry: args["entry"],
    theme: args["theme"],
    debug: args["debug"] === "true",
    window: {
      width: parseInt(args["width"] || "1024"),
      height: parseInt(args["height"] || "768"),
      windows: {
        mica: args["windows-mica"] === "true",
        acrylic: args["windows-acrylic"] === "true",
      },
      macOS: {
        titleBarStyle: args["macos-title-bar-style"] || "default",
      },
      linux: {
        gtkTheme: args["linux-gtk-theme"] || null,
      }
    },
    ipc: {
      transport: args["ipc-transport"] || "stdio",
    }
  }).catch(err => {
    console.error("[basiraui] Runtime fatal error:", err);
    process.exit(1);
  });
}
