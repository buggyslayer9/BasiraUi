/**
 * @typedef {Object} RuntimeConfig
 * @property {string} [appName]
 * @property {WindowConfig} [window]
 * @property {IpcConfig} [ipc]
 * @property {RendererConfig} [renderer]
 * @property {PermissionsConfig} [permissions]
 */

/**
 * @typedef {Object} WindowConfig
 * @property {string} [title]
 * @property {number} [width]
 * @property {number} [height]
 * @property {number} [minWidth]
 * @property {number} [minHeight]
 * @property {number} [maxWidth]
 * @property {number} [maxHeight]
 * @property {number} [x]
 * @property {number} [y]
 * @property {boolean} [resizable]
 * @property {boolean} [fullscreen]
 * @property {boolean} [alwaysOnTop]
 * @property {boolean} [decorations]
 * @property {boolean} [transparent]
 */

/**
 * @typedef {Object} IpcConfig
 * @property {"websocket"|"stdio"|"shared-memory"} [transport]
 * @property {number} [port]
 * @property {number} [maxPayloadSize]
 * @property {boolean} [validateSchemas]
 */

/**
 * @typedef {Object} RendererConfig
 * @property {"skia"|"webgpu"|"native"} [backend]
 * @property {boolean} [gpu]
 * @property {number} [targetFps]
 */

/**
 * @typedef {Object} PermissionsConfig
 * @property {Object} [fs]
 * @property {string[]} [fs.scope]
 * @property {Object} [shell]
 * @property {boolean} [shell.open]
 * @property {Object} [clipboard]
 * @property {boolean} [clipboard.read]
 * @property {boolean} [clipboard.write]
 * @property {Object} [network]
 * @property {string[]} [network.allowedHosts]
 */

export {};
