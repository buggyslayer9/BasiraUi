/**
 * BasiraUI Security Module
 *
 * Implements the capability-based permissions system, CSP enforcement,
 * and IPC validation.
 *
 * PRD §18
 */

// ── Permission Types ────────────────────────────────────────────────────────

/**
 * @typedef {Object} PermissionsManifest
 * @property {FsPermission} [fs]
 * @property {ShellPermission} [shell]
 * @property {ClipboardPermission} [clipboard]
 * @property {NetworkPermission} [network]
 * @property {NotificationPermission} [notification]
 * @property {CameraPermission} [camera]
 * @property {string[]} [ipcChannels] - Allowed IPC channels (whitelist)
 */

/**
 * @typedef {Object} FsPermission
 * @property {string[]} scope - Glob patterns for allowed paths
 * @property {boolean} [readOnly]
 */

/**
 * @typedef {Object} ShellPermission
 * @property {boolean} open - Allow opening URLs / files in default app
 * @property {boolean} [execute] - Allow shell command execution (dangerous)
 * @property {string[]} [allowedCommands] - Whitelist of allowed commands
 */

/**
 * @typedef {Object} ClipboardPermission
 * @property {boolean} read
 * @property {boolean} write
 */

/**
 * @typedef {Object} NetworkPermission
 * @property {string[]} allowedHosts - e.g. ["api.example.com", "*.basiraui.dev"]
 * @property {boolean} [allowLocalhost]
 */

/**
 * @typedef {Object} NotificationPermission
 * @property {boolean} allowed
 */

/**
 * @typedef {Object} CameraPermission
 * @property {boolean} allowed
 */

// ── Permission Checker ──────────────────────────────────────────────────────

export class PermissionChecker {
  /** @type {PermissionsManifest} */
  #manifest;

  /**
   * @param {PermissionsManifest} manifest - From basiraui.config.ts
   */
  constructor(manifest = {}) {
    this.#manifest = manifest;
  }

  /**
   * Check if a file system path is allowed.
   * @param {string} path
   * @param {"read"|"write"} mode
   * @returns {boolean}
   */
  checkFs(path, mode = "read") {
    if (!this.#manifest.fs) return false;
    if (mode === "write" && this.#manifest.fs.readOnly) return false;

    return this.#manifest.fs.scope.some((pattern) =>
      this.#matchGlob(path, this.#expandVars(pattern))
    );
  }

  /**
   * Check if a shell operation is allowed.
   * @param {"open"|"execute"} operation
   * @param {string} [command]
   */
  checkShell(operation, command) {
    if (!this.#manifest.shell) return false;
    if (operation === "open") return !!this.#manifest.shell.open;
    if (operation === "execute") {
      if (!this.#manifest.shell.execute) return false;
      if (command && this.#manifest.shell.allowedCommands) {
        return this.#manifest.shell.allowedCommands.includes(command);
      }
      return true;
    }
    return false;
  }

  /**
   * Check if clipboard access is allowed.
   * @param {"read"|"write"} mode
   */
  checkClipboard(mode) {
    if (!this.#manifest.clipboard) return false;
    return !!this.#manifest.clipboard[mode];
  }

  /**
   * Check if a network request to a host is allowed.
   * @param {string} host
   */
  checkNetwork(host) {
    if (!this.#manifest.network) return false;
    if (host === "localhost" || host === "127.0.0.1") {
      return !!this.#manifest.network.allowLocalhost;
    }
    return this.#manifest.network.allowedHosts.some((pattern) =>
      this.#matchGlob(host, pattern)
    );
  }

  /**
   * Check if an IPC channel is allowed.
   * @param {string} channel
   */
  checkIpc(channel) {
    if (!this.#manifest.ipcChannels) return true; // No whitelist = all allowed
    return this.#manifest.ipcChannels.includes(channel);
  }

  /**
   * Validate the entire manifest for correctness.
   * @returns {{ valid: boolean, warnings: string[] }}
   */
  validate() {
    const warnings = [];

    if (this.#manifest.shell?.execute && !this.#manifest.shell?.allowedCommands) {
      warnings.push("Shell execute is enabled without an allowedCommands whitelist. This is a security risk.");
    }

    if (this.#manifest.fs?.scope?.some((s) => s === "**" || s === "/**")) {
      warnings.push("File system scope allows unrestricted access. Consider narrowing the scope.");
    }

    if (this.#manifest.network?.allowedHosts?.includes("*")) {
      warnings.push("Network allows all hosts. Consider restricting to specific domains.");
    }

    return { valid: warnings.length === 0, warnings };
  }

  // ── Helpers ─────────────────────────────────────────────────────────────

  #expandVars(pattern) {
    return pattern
      .replace("$APPDATA", process.env.APPDATA || "")
      .replace("$HOME", process.env.HOME || process.env.USERPROFILE || "")
      .replace("$TEMP", process.env.TEMP || "/tmp");
  }

  #matchGlob(str, pattern) {
    // Simple glob matching (* and **)
    const regex = pattern
      .replace(/\\/g, "/")
      .replace(/\*\*/g, "⧫")
      .replace(/\*/g, "[^/]*")
      .replace(/⧫/g, ".*");
    return new RegExp(`^${regex}$`).test(str.replace(/\\/g, "/"));
  }
}

// ── Content Security Policy ─────────────────────────────────────────────────

export class ContentSecurityPolicy {
  #directives;

  constructor() {
    this.#directives = {
      "default-src": ["'self'"],
      "script-src": ["'self'"],
      "style-src": ["'self'", "'unsafe-inline'"],
      "img-src": ["'self'", "data:", "blob:"],
      "font-src": ["'self'"],
      "connect-src": ["'self'"],
      "media-src": ["'self'"],
      "object-src": ["'none'"],
      "base-uri": ["'self'"],
      "form-action": ["'self'"],
      "frame-ancestors": ["'none'"],
    };
  }

  /**
   * Allow an additional source for a directive.
   * @param {string} directive
   * @param {string} source
   */
  allow(directive, source) {
    if (!this.#directives[directive]) {
      this.#directives[directive] = [];
    }
    this.#directives[directive].push(source);
    return this;
  }

  /** Generate the CSP header string. */
  toString() {
    return Object.entries(this.#directives)
      .map(([dir, sources]) => `${dir} ${sources.join(" ")}`)
      .join("; ");
  }
}

// ── IPC Schema Validator ────────────────────────────────────────────────────

export class IpcValidator {
  /** @type {Map<string, Object>} */
  #schemas = new Map();

  /**
   * Register a JSON schema for a channel's arguments.
   * @param {string} channel
   * @param {Object} schema - JSON Schema object
   */
  register(channel, schema) {
    this.#schemas.set(channel, schema);
  }

  /**
   * Validate IPC arguments against a registered schema.
   * @param {string} channel
   * @param {any[]} args
   * @returns {{ valid: boolean, errors: string[] }}
   */
  validate(channel, args) {
    const schema = this.#schemas.get(channel);
    if (!schema) return { valid: true, errors: [] };

    // Simplified validation — in production use ajv or similar
    const errors = [];
    if (schema.maxArgs !== undefined && args.length > schema.maxArgs) {
      errors.push(`Too many arguments (got ${args.length}, max ${schema.maxArgs})`);
    }
    if (schema.minArgs !== undefined && args.length < schema.minArgs) {
      errors.push(`Too few arguments (got ${args.length}, min ${schema.minArgs})`);
    }
    return { valid: errors.length === 0, errors };
  }
}
