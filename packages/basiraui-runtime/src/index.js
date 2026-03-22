/**
 * BasiraUI Core Runtime — Entry Point
 *
 * This module bootstraps the BasiraUI runtime:
 *   1. Initializes the IPC bridge between frontend and backend processes
 *   2. Creates the native window via the platform adapter
 *   3. Sets up the rendering pipeline
 *   4. Loads the font subsystem
 */

export { IpcBridge, createIpcBridge } from "./ipc/bridge.js";
export { WindowManager, createWindow } from "./window/manager.js";
export { Renderer, createRenderer } from "./renderer/index.js";
export { FontManager } from "./renderer/font.js";
export { PlatformAdapter, detectPlatform } from "./platform/adapter.js";

/**
 * Bootstrap the full BasiraUI runtime.
 *
 * @param {import('./types.js').RuntimeConfig} config
 */
export async function bootstrap(config) {
  const platform = detectPlatform();
  console.log(`[basiraui] Bootstrapping on ${platform.os}/${platform.arch}`);

  // 1. IPC Bridge
  const ipc = createIpcBridge(config.ipc);
  console.log("[basiraui] IPC bridge ready");

  // 2. Window
  const window = await createWindow({
    title: config.appName ?? "BasiraUI App",
    width: config.window?.width ?? 1024,
    height: config.window?.height ?? 768,
    ...config.window,
  });
  console.log(`[basiraui] Window created: ${window.id}`);

  // 3. Renderer
  const renderer = createRenderer({
    backend: config.renderer?.backend ?? "skia",
    gpu: config.renderer?.gpu ?? true,
  });
  console.log(`[basiraui] Renderer initialized (${renderer.backend})`);

  return { ipc, window, renderer, platform };
}
